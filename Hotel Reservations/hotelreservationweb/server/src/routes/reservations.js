import express from "express";
import { requireAuth } from "../middleware/auth.js";

export function createReservationRouter(db) {
  const router = express.Router();

  router.get("/", requireAuth, async (req, res) => {
    try {
      const reservations = await db.reservation.findMany({
        where: { userId: req.user.id },
        orderBy: { createdAt: "desc" },
        include: {
          room: {
            select: {
              roomNumber: true,
              type: true,
              pricePerNight: true,
              imageUrl: true,
            },
          },
        },
      });

      const result = reservations.map(({ room, ...r }) => ({
        id: r.id,
        room_id: r.roomId, 
        check_in: r.checkIn,   
        check_out: r.checkOut, 
        status: r.status,
        createdAt: r.createdAt,
        roomNumber: room.roomNumber,
        type: room.type,
        price: room.pricePerNight, 
        imageUrl: room.imageUrl,
      }));

      res.json(result);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Σφάλμα κατά την ανάκτηση κρατήσεων." });
    }
  });

  router.post("/", requireAuth, async (req, res) => {
    try {
      const { roomId, checkIn, checkOut } = req.body;

      if (!roomId || !checkIn || !checkOut)
        return res.status(400).json({ message: "Λείπουν στοιχεία κράτησης." });
      if (checkOut <= checkIn)
        return res.status(400).json({ message: "Το check-out πρέπει να είναι μετά το check-in." });

      const checkInDate = new Date(checkIn);
      const checkOutDate = new Date(checkOut);

      const conflict = await db.reservation.findFirst({
        where: {
          roomId,
          status: { not: "cancelled" },
          AND: [
            { checkIn: { lt: checkOutDate } },
            { checkOut: { gt: checkInDate } },
          ],
        },
      });

      if (conflict)
        return res.status(409).json({ message: "Το δωμάτιο δεν είναι διαθέσιμο για αυτές τις ημερομηνίες." });

      const reservation = await db.reservation.create({
        data: {
          userId: req.user.id,
          roomId,
          checkIn: checkInDate,
          checkOut: checkOutDate,
          status: "confirmed",
        },
      });

      res.status(201).json({
        message: "Η κράτηση ολοκληρώθηκε επιτυχώς!",
        reservationId: reservation.id,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Σφάλμα κατά την καταχώρηση κράτησης." });
    }
  });

  router.delete("/:id", requireAuth, async (req, res) => {
    try {
      const id = parseInt(req.params.id, 10);

      const reservation = await db.reservation.findFirst({
        where: { id, userId: req.user.id },
      });

      if (!reservation)
        return res.status(404).json({ message: "Η κράτηση δεν βρέθηκε." });

      await db.reservation.update({
        where: { id },
        data: { status: "cancelled" },
      });

      res.json({ message: "Η κράτηση ακυρώθηκε επιτυχώς." });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Σφάλμα κατά την ακύρωση." });
    }
  });

  return router;
}