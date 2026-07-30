import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export function createAuthRouter(db) {
  const router = express.Router();

  // REGISTER
  router.post("/register", async (req, res) => {
    try {
      const { name, email, phone, password } = req.body;

      if (!name || !email || !password)
        return res.status(400).json({ message: "Συμπλήρωσε όνομα, email και κωδικό." });
      if (password.length < 6)
        return res.status(400).json({ message: "Ο κωδικός πρέπει να έχει τουλάχιστον 6 χαρακτήρες." });

      const existing = await db.user.findUnique({ where: { email } });
      if (existing)
        return res.status(409).json({ message: "Υπάρχει ήδη λογαριασμός με αυτό το email." });

      const passwordHash = await bcrypt.hash(password, 10);

      const user = await db.user.create({
        data: { name, email, phone: phone || null, passwordHash },
      });

      const token = jwt.sign({ id: user.id, email }, process.env.JWT_SECRET, { expiresIn: "7d" });
      res.status(201).json({
        token,
        user: { id: user.id, name: user.name, email: user.email, phone: user.phone || "" },
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Κάτι πήγε στραβά στον server." });
    }
  });

  // LOGIN
  router.post("/login", async (req, res) => {
    try {
      const { email, password } = req.body;

      if (!email || !password)
        return res.status(400).json({ message: "Συμπλήρωσε email και κωδικό." });

      const user = await db.user.findUnique({ where: { email } });
      if (!user)
        return res.status(401).json({ message: "Λάθος στοιχεία σύνδεσης." });

      const ok = await bcrypt.compare(password, user.passwordHash);
      if (!ok)
        return res.status(401).json({ message: "Λάθος στοιχεία σύνδεσης." });

      const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: "7d" });
      res.json({
        token,
        user: { id: user.id, name: user.name, email: user.email, phone: user.phone || "" },
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Κάτι πήγε στραβά στον server." });
    }
  });

  return router;
}
