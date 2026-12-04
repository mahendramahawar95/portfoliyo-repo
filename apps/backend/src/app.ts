import cors from "cors";
import express from "express";
import { errorHandler } from "./middleware/error";
import contactRoutes from "./routes/routes";

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());

app.use("/api/contact", contactRoutes);

app.use(errorHandler);

export default app;
