import "dotenv/config";
import express from "express";
import cors from "cors";
import siteRoutes from "./src/routes/siteRoutes.js";
import errorMiddleware from "./src/middlewares/errorMiddlewares.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: "10mb" }));

app.use("/api", siteRoutes);
app.use(errorMiddleware);

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});

export default app;
