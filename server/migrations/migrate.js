import pool from "../src/config/database.js";

const migrateUpQuery = `
  CREATE TABLE IF NOT EXISTS site_settings (
    id INT PRIMARY KEY DEFAULT 1 CHECK (id = 1),
    profile JSONB NOT NULL,
    stats JSONB NOT NULL,
    spmb JSONB NOT NULL,
    contact JSONB NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW()
  );

  CREATE TABLE IF NOT EXISTS activities (
    id BIGSERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    "desc" TEXT NOT NULL DEFAULT '',
    image TEXT NOT NULL DEFAULT '',
    created_at TIMESTAMPTZ DEFAULT NOW()
  );

  CREATE TABLE IF NOT EXISTS achievements (
    id BIGSERIAL PRIMARY KEY,
    medal TEXT NOT NULL DEFAULT '',
    student_name TEXT NOT NULL DEFAULT '',
    title TEXT NOT NULL,
    year TEXT NOT NULL DEFAULT '',
    image TEXT NOT NULL DEFAULT '',
    created_at TIMESTAMPTZ DEFAULT NOW()
  );

  CREATE TABLE IF NOT EXISTS faqs (
    id BIGSERIAL PRIMARY KEY,
    question TEXT NOT NULL,
    answer TEXT NOT NULL DEFAULT '',
    created_at TIMESTAMPTZ DEFAULT NOW()
  );

  INSERT INTO site_settings (id, profile, stats, spmb, contact)
  VALUES (
    1,
    '{"fullName":"MTs. Assya''diyah Sungi Kulon","npsn":"60727529","status":"Swasta","foundation":"Yayasan Banu Thoyyib","accreditation":"Terakreditasi B","accreditationBadge":"B","visionQuote":"Terbentuknya anak didik yang mampu di bidang IMTAQ dan IPTEK serta berakhlakul karimah.","missions":[]}'::jsonb,
    '{"students":127,"teachers":12,"classes":6}'::jsonb,
    '{"badge":"SPMB 2027/2028","registrationUrl":"","brochureImage":""}'::jsonb,
    '{"whatsapp":"6285790827510","whatsappDisplay":"0857-9082-7510","email":"mtsassyadiyah2009@gmail.com","operatingHours":[],"socials":{"instagram":"","facebook":"","tiktok":""}}'::jsonb
  )
  ON CONFLICT (id) DO NOTHING;
`;

const migrateDownQuery = `
  DROP TABLE IF EXISTS faqs CASCADE;
  DROP TABLE IF EXISTS achievements CASCADE;
  DROP TABLE IF EXISTS activities CASCADE;
  DROP TABLE IF EXISTS site_settings CASCADE;
`;

const runMigration = async () => {
  const action = process.argv[2];

  try {
    if (action === "up") {
      await pool.query(migrateUpQuery);
      console.log("Migration UP berhasil dijalankan!");
    } else if (action === "down") {
      await pool.query(migrateDownQuery);
      console.log("Migration DOWN berhasil dijalankan!");
    } else {
      console.log(
        "Gunakan argumen 'up' atau 'down'. Contoh: node --env-file=.env migrations/migrate.js up",
      );
    }
  } catch (error) {
    console.error("Migration gagal:", error);
  } finally {
    await pool.end();
  }
};

runMigration();
