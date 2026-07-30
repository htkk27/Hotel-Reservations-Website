import express from "express";
import { requireAuth } from "../middleware/auth.js";

export function createRoomRouter(db) {
  const router = express.Router();

  router.get("/", requireAuth, async (req, res) => {
    try {
      const rooms = await db.room.findMany({
        orderBy: { pricePerNight: "asc" },
      });

      const formattedRooms = rooms.map(room => ({
        ...room,
        price: room.pricePerNight
      }));
      res.json(formattedRooms); 
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error." });
    }
  });

  router.get("/available", requireAuth, async (req, res) => {
    try {
      const { checkIn, checkOut } = req.query;

      if (!checkIn || !checkOut)
        return res.status(400).json({ message: "Λείπουν ημερομηνίες." });
      if (checkOut <= checkIn)
        return res.status(400).json({ message: "Το check-out πρέπει να είναι μετά το check-in." });

      const checkInDate = new Date(checkIn);
      const checkOutDate = new Date(checkOut);

      const conflictingReservations = await db.reservation.findMany({
        where: {
          status: { not: "cancelled" },
          AND: [
            { checkIn: { lt: checkOutDate } },
            { checkOut: { gt: checkInDate } },
          ],
        },
        select: { roomId: true },
      });

      const occupiedRoomIds = conflictingReservations.map((r) => r.roomId);

      const rooms = await db.room.findMany({
        where: {
          id: { notIn: occupiedRoomIds.length > 0 ? occupiedRoomIds : [-1] },
        },
        orderBy: { pricePerNight: "asc" },
      });

      const formattedRooms = rooms.map(room => ({
        ...room,
        price: room.pricePerNight
      }));
      res.json(formattedRooms); 
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error." });
    }
  });

  router.get("/:id", requireAuth, async (req, res) => {
    try {
      const id = parseInt(req.params.id);

      if (isNaN(id))
        return res.status(400).json({ message: "Μη έγκυρο ID δωματίου." });

      const room = await db.room.findUnique({
        where: { id },
      });

      if (!room)
        return res.status(404).json({ message: "Το δωμάτιο δεν βρέθηκε." });

      res.json({ ...room, price: Number(room.pricePerNight) }); 
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error." });
    }
  });

  return router;
}