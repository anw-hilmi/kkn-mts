import pool from "../config/database.js";
import sendSuccessResponse from "../utils/response.js";
import { uploadToSupabase, deleteFromSupabase } from "../utils/storage.js";
import NotFoundError from "../exceptions/notFoundError.js";

export const getSiteData = async (req, res, next) => {
  try {
    const [settingsRes, activitiesRes, achievementsRes, faqsRes] =
      await Promise.all([
        pool.query(
          "SELECT profile, stats, spmb, contact FROM site_settings WHERE id = 1",
        ),
        pool.query(
          'SELECT id, title, "desc", image FROM activities ORDER BY id ASC',
        ),
        pool.query(
          `SELECT id, medal, student_name AS "studentName",
                  title, year, image
           FROM achievements ORDER BY id ASC`,
        ),
        pool.query("SELECT id, question, answer FROM faqs ORDER BY id ASC"),
      ]);

    if (settingsRes.rowCount === 0) {
      throw new NotFoundError("Data pengaturan website belum tersedia");
    }

    return sendSuccessResponse(
      res,
      {
        ...settingsRes.rows[0],
        activities: activitiesRes.rows,
        achievements: achievementsRes.rows,
        faqs: faqsRes.rows,
      },
      "Data website berhasil diambil",
    );
  } catch (err) {
    next(err);
  }
};

export const saveSiteData = async (req, res, next) => {
  const client = await pool.connect();
  let removedImages = [];

  try {
    const {
      profile,
      stats,
      spmb,
      contact,
      activities = [],
      achievements = [],
      faqs = [],
    } = req.body;

    // 1. Kumpulkan semua URL gambar lama dari DB
    const oldSettings = await client.query(
      "SELECT spmb FROM site_settings WHERE id = 1",
    );
    const oldActivities = await client.query("SELECT image FROM activities");
    const oldAchievements = await client.query(
      "SELECT image FROM achievements",
    );

    const oldUrls = [
      oldSettings.rows[0]?.spmb?.brochureImage,
      ...oldActivities.rows.map((r) => r.image),
      ...oldAchievements.rows.map((r) => r.image),
    ].filter(Boolean);

    const newUrlSet = new Set(
      [
        spmb?.brochureImage,
        ...activities.map((a) => a.image),
        ...achievements.map((a) => a.image),
      ].filter(Boolean),
    );

    removedImages = oldUrls.filter((url) => !newUrlSet.has(url));

    // 2. Simpan perubahan ke DB
    await client.query("BEGIN");

    await client.query(
      `UPDATE site_settings
       SET profile = $1, stats = $2, spmb = $3, contact = $4, updated_at = NOW()
       WHERE id = 1`,
      [profile, stats, spmb, contact],
    );

    await client.query("DELETE FROM activities");
    for (const item of activities) {
      await client.query(
        'INSERT INTO activities (title, "desc", image) VALUES ($1, $2, $3)',
        [item.title || "", item.desc || "", item.image || ""],
      );
    }

    await client.query("DELETE FROM achievements");
    for (const item of achievements) {
      await client.query(
        `INSERT INTO achievements (medal, student_name, title, year, image)
         VALUES ($1, $2, $3, $4, $5)`,
        [
          item.medal || "",
          item.studentName || "",
          item.title || "",
          item.year || "",
          item.image || "",
        ],
      );
    }

    await client.query("DELETE FROM faqs");
    for (const item of faqs) {
      await client.query(
        "INSERT INTO faqs (question, answer) VALUES ($1, $2)",
        [item.question || "", item.answer || ""],
      );
    }

    await client.query("COMMIT");

    // 3. Hapus file lama di Supabase yang sudah tidak dipakai
    await deleteFromSupabase(removedImages);

    return sendSuccessResponse(res, null, "Semua perubahan berhasil disimpan");
  } catch (err) {
    await client.query("ROLLBACK");
    next(err);
  } finally {
    client.release();
  }
};

export const uploadMedia = async (req, res, next) => {
  try {
    const folder = req.body.folder || "general";
    const url = await uploadToSupabase(req.file, folder);
    return sendSuccessResponse(res, { url }, "Upload berhasil", 201);
  } catch (err) {
    next(err);
  }
};
