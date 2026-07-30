import express from "express";
import bcrypt from "bcryptjs";
import { requireAuth } from "../middleware/auth.js";

export function createUserRouter(db) {
  const router = express.Router();

  router.get("/me", requireAuth, async (req, res) => {
    try {
      const user = await db.user.findUnique({
        where: { id: req.user.id },
        select: { id: true, name: true, email: true, phone: true, createdAt: true },
      });

      if (!user)
        return res.status(404).json({ message: "Ο χρήστης δεν βρέθηκε." });

      res.json({ user });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Σφάλμα κατά την ανάκτηση προφίλ." });
    }
  });

  router.put("/me", requireAuth, async (req, res) => {
    try {
      const { name, phone } = req.body;

      if (!name)
        return res.status(400).json({ message: "Το όνομα είναι υποχρεωτικό." });

      const user = await db.user.update({
        where: { id: req.user.id },
        data: { name, phone: phone || null },
        select: { id: true, name: true, email: true, phone: true, createdAt: true },
      });

      res.json({ user, message: "Το προφίλ ενημερώθηκε επιτυχώς." });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Σφάλμα κατά την ενημέρωση προφίλ." });
    }
  });

  router.put("/change-password", requireAuth, async (req, res) => {
    try {
      const { currentPassword, newPassword } = req.body;

      if (!currentPassword || !newPassword)
        return res.status(400).json({ message: "Συμπλήρωσε τρέχον και νέο κωδικό." });
      if (newPassword.length < 6)
        return res.status(400).json({ message: "Ο νέος κωδικός πρέπει να έχει 6+ χαρακτήρες." });

      const user = await db.user.findUnique({ where: { id: req.user.id } });
      if (!user)
        return res.status(404).json({ message: "Ο χρήστης δεν βρέθηκε." });

      const ok = await bcrypt.compare(currentPassword, user.passwordHash);
      if (!ok)
        return res.status(401).json({ message: "Ο τρέχων κωδικός δεν είναι σωστός." });

      const newHash = await bcrypt.hash(newPassword, 10);
      await db.user.update({
        where: { id: req.user.id },
        data: { passwordHash: newHash },
      });

      res.json({ message: "Ο κωδικός άλλαξε επιτυχώς." });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Σφάλμα κατά την αλλαγή κωδικού." });
    }
  });

  return router;
}