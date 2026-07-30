import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { db } from "./db.js";
import { createAuthRouter } from "./routes/auth.js";
import { createUserRouter } from "./routes/users.js";
import { createRoomRouter } from "./routes/rooms.js";
import { createReservationRouter } from "./routes/reservations.js";

dotenv.config();

const app = express();

app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

app.get("/", (req, res) => res.json({ message: "Backend OK" }));

// Composition root: inject Prisma db once here
app.use("/api/auth",         createAuthRouter(db));
app.use("/api/users",        createUserRouter(db));
app.use("/api/rooms",        createRoomRouter(db));
app.use("/api/reservations", createReservationRouter(db));

app.listen(process.env.PORT, () => {
  console.log("Server running on port", process.env.PORT);
});
