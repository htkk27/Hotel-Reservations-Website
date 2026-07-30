import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { createReservation, getAvailableRooms } from "../api";

import room1 from "../assets/rooms/room1.png";
import room2 from "../assets/rooms/room2.png";
import room3 from "../assets/rooms/room3.png";
import room4 from "../assets/rooms/room4.png";

const ROOM_IMAGES = {
  "101": room1,   // Single
  "201": room2,   // Double
  "301": room3,   // Triple
  "401": room4,   // Suite
};
const FALLBACK_IMAGES = [room1, room2, room3, room4];

function getRoomImage(room, index) {
  return ROOM_IMAGES[room.roomNumber] || FALLBACK_IMAGES[index % 4];
}

export default function Search() {
  const navigate = useNavigate();
  const { search } = useLocation();

  const params   = useMemo(() => new URLSearchParams(search), [search]);
  const checkIn  = params.get("checkIn");
  const checkOut = params.get("checkOut");

  const [rooms, setRooms]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState("");

  const [confirmRoom, setConfirmRoom]       = useState(null);
  const [bookingSuccess, setBookingSuccess] = useState(null);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingError, setBookingError]     = useState("");

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const diff = new Date(checkOut) - new Date(checkIn);
    return Math.max(0, Math.round(diff / (1000 * 60 * 60 * 24)));
  }, [checkIn, checkOut]);

  useEffect(() => {
    (async () => {
      setLoading(true);
      setError("");
      try {
        const data = await getAvailableRooms(checkIn, checkOut);
        setRooms(data || []);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    })();
  }, [checkIn, checkOut]);

  function handleBookClick(room) {
    setBookingError("");
    setConfirmRoom(room);
  }

  async function confirmBooking() {
    setBookingLoading(true);
    setBookingError("");
    try {
      await createReservation({ roomId: confirmRoom.id, checkIn, checkOut });
      const total = (Number(confirmRoom.pricePerNight) * nights).toFixed(2);
      setBookingSuccess({ room: confirmRoom, nights, total });
      setConfirmRoom(null);
    } catch (e) {
      setBookingError(e.message);
    } finally {
      setBookingLoading(false);
    }
  }

  const formatDate = (d) =>
    new Date(d).toLocaleDateString("el-GR", { day: "numeric", month: "long", year: "numeric" });

  return (
    <div style={styles.page}>
      {/* ── TOP BAR ── */}
      <header style={styles.topBar}>
        <div style={styles.brand} onClick={() => navigate("/home")} role="button" tabIndex={0}>
          🏨 Hotel Reservation
        </div>
        <button
          style={styles.backBtn}
          onClick={() => navigate("/home")}
          onMouseEnter={(e) => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 6px 16px rgba(0,0,0,0.15)"; }}
          onMouseLeave={(e) => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "0 2px 8px rgba(0,0,0,0.1)"; }}
        >
          ← Επιστροφή
        </button>
      </header>

      <main style={styles.main}>
        {/* ── HERO ── */}
        <div style={styles.heroSection}>
          <h1 style={styles.heroTitle}>🏠 Διαθέσιμα Δωμάτια</h1>
          <p style={styles.heroSubtitle}>
            📅 <b style={{ color: "white" }}>{formatDate(checkIn)}</b>
            {" → "}
            <b style={{ color: "white" }}>{formatDate(checkOut)}</b>
            {"  ·  "}
            <b style={{ color: "white" }}>{nights}</b> {nights === 1 ? "διανυκτέρευση" : "διανυκτερεύσεις"}
          </p>
        </div>

        <div style={styles.contentWrap}>
          {loading && (
            <div style={styles.loadingBox}>
              <div style={styles.spinner}></div>
              <p style={{ marginTop: 16, color: "#666", fontWeight: 600 }}>Φόρτωση διαθεσιμότητας...</p>
            </div>
          )}

          {error && <div style={styles.errorBox}>⚠️ {error}</div>}

          {!loading && rooms.length === 0 && !error && (
            <div style={styles.emptyState}>
              <div style={{ fontSize: 64, marginBottom: 16 }}>🔍</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: "#111", marginBottom: 8 }}>
                Δεν βρέθηκαν διαθέσιμα δωμάτια
              </div>
              <div style={{ fontSize: 15, color: "#6b7280" }}>Δοκίμασε διαφορετικές ημερομηνίες.</div>
            </div>
          )}

          {!loading && rooms.length > 0 && (
            <>
              <div style={styles.grid}>
                {rooms.map((r, idx) => (
                  <div key={r.id} style={styles.roomCard}
                    onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 16px 40px rgba(0,0,0,0.15)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.08)"; }}
                  >
                    <div style={styles.imageWrap}>
                      <img src={getRoomImage(r, idx)} alt={`${r.type} room`} style={styles.image} />
                      <div style={styles.typeBadge}>{r.type}</div>
                      <div style={styles.guestBadge}>👥 {r.maxGuests} άτομα</div>
                    </div>

                    <div style={styles.roomBody}>
                      <div style={styles.roomTitle}>Δωμάτιο {r.roomNumber}</div>
                      <div style={styles.roomDesc}>{r.description || "Διαθέσιμο δωμάτιο."}</div>

                      <div style={styles.priceRow}>
                        <div>
                          <span style={styles.priceAmount}>{Number(r.pricePerNight).toFixed(2)}€</span>
                          <span style={styles.priceLabel}> / βράδυ</span>
                        </div>
                        {nights > 0 && (
                          <div style={styles.totalPreview}>
                            Σύνολο: <strong>{(Number(r.pricePerNight) * nights).toFixed(2)}€</strong>
                          </div>
                        )}
                      </div>

                      <button
                        style={styles.bookBtn}
                        onClick={() => handleBookClick(r)}
                        onMouseEnter={(e) => { e.target.style.background = "linear-gradient(135deg, #5a6fd6 0%, #6a3f94 100%)"; }}
                        onMouseLeave={(e) => { e.target.style.background = "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"; }}
                      >
                        🛎️ Κράτηση
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div style={styles.smallNote}>
                ✅ Οι τιμές είναι ανά διανυκτέρευση. Η κράτηση επιβεβαιώνεται άμεσα.
              </div>
            </>
          )}
        </div>
      </main>

  
      {confirmRoom && (
        <div style={styles.overlay} onClick={() => setConfirmRoom(null)}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <div style={styles.modalTitle}>🛎️ Επιβεβαίωση Κράτησης</div>
              <button style={styles.closeBtn} onClick={() => setConfirmRoom(null)}>✕</button>
            </div>

            <img src={getRoomImage(confirmRoom, 0)} alt={confirmRoom.type} style={styles.modalImage} />

            <div style={styles.modalBody}>
              <div style={styles.modalRoomName}>
                Δωμάτιο {confirmRoom.roomNumber} — {confirmRoom.type}
              </div>

              <div style={styles.modalInfoGrid}>
                <div style={styles.modalInfoItem}>
                  <span style={styles.modalInfoLabel}>📅 Check-in</span>
                  <span style={styles.modalInfoValue}>{formatDate(checkIn)}</span>
                </div>
                <div style={styles.modalInfoItem}>
                  <span style={styles.modalInfoLabel}>📅 Check-out</span>
                  <span style={styles.modalInfoValue}>{formatDate(checkOut)}</span>
                </div>
                <div style={styles.modalInfoItem}>
                  <span style={styles.modalInfoLabel}>🌙 Διανυκτερεύσεις</span>
                  <span style={styles.modalInfoValue}>{nights}</span>
                </div>
                <div style={styles.modalInfoItem}>
                  <span style={styles.modalInfoLabel}>💶 Τιμή/βράδυ</span>
                  <span style={styles.modalInfoValue}>{Number(confirmRoom.pricePerNight).toFixed(2)}€</span>
                </div>
              </div>

              <div style={styles.totalBox}>
                <span style={styles.totalLabel}>Συνολικό Κόστος</span>
                <span style={styles.totalAmount}>
                  {(Number(confirmRoom.pricePerNight) * nights).toFixed(2)}€
                </span>
              </div>

              {bookingError && <div style={styles.modalError}>⚠️ {bookingError}</div>}

              <div style={styles.modalActions}>
                <button style={styles.cancelModalBtn} onClick={() => setConfirmRoom(null)}>
                  Ακύρωση
                </button>
                <button
                  style={{ ...styles.confirmBtn, opacity: bookingLoading ? 0.7 : 1 }}
                  onClick={confirmBooking}
                  disabled={bookingLoading}
                >
                  {bookingLoading ? "⏳ Γίνεται κράτηση..." : "✅ Επιβεβαίωση Κράτησης"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {bookingSuccess && (
        <div style={styles.overlay}>
          <div style={{ ...styles.modal, maxWidth: 480 }}>
            <div style={styles.successHeader}>
              <div style={{ fontSize: 56, marginBottom: 12 }}>✅</div>
              <div style={styles.successTitle}>Η κράτησή σου επιβεβαιώθηκε!</div>
            </div>

            <div style={styles.modalBody}>
              <div style={styles.successDetails}>
                <div style={styles.successRow}>
                  <span>🏠 Δωμάτιο</span>
                  <strong>{bookingSuccess.room.roomNumber} — {bookingSuccess.room.type}</strong>
                </div>
                <div style={styles.successRow}>
                  <span>📅 Check-in</span>
                  <strong>{formatDate(checkIn)}</strong>
                </div>
                <div style={styles.successRow}>
                  <span>📅 Check-out</span>
                  <strong>{formatDate(checkOut)}</strong>
                </div>
                <div style={styles.successRow}>
                  <span>🌙 Διανυκτερεύσεις</span>
                  <strong>{bookingSuccess.nights}</strong>
                </div>
              </div>

              <div style={{ ...styles.totalBox, background: "linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)", border: "2px solid #10b981" }}>
                <span style={{ ...styles.totalLabel, color: "#065f46" }}>Συνολικό Κόστος</span>
                <span style={{ ...styles.totalAmount, color: "#065f46" }}>{bookingSuccess.total}€</span>
              </div>

              <button style={styles.confirmBtn} onClick={() => navigate("/my-bookings")}>
                📋 Δες τις κρατήσεις μου
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  },
  topBar: {
    height: 70,
    padding: "0 24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    background: "rgba(255,255,255,0.95)",
    backdropFilter: "blur(10px)",
    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  brand: {
    fontSize: 20,
    fontWeight: 900,
    letterSpacing: -0.5,
    cursor: "pointer",
    userSelect: "none",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  backBtn: {
    padding: "10px 20px",
    borderRadius: 12,
    border: "none",
    background: "white",
    cursor: "pointer",
    fontWeight: 700,
    fontSize: 14,
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    transition: "all 0.3s ease",
  },
  main: {
    padding: "40px 24px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  heroSection: {
    textAlign: "center",
    marginBottom: 32,
  },
  heroTitle: {
    margin: 0,
    marginBottom: 10,
    fontSize: 40,
    fontWeight: 900,
    color: "white",
    textShadow: "0 4px 20px rgba(0,0,0,0.2)",
  },
  heroSubtitle: {
    margin: 0,
    fontSize: 16,
    color: "rgba(255,255,255,0.85)",
    fontWeight: 500,
  },
  contentWrap: {
    width: "100%",
    maxWidth: 1100,
  },
  loadingBox: {
    textAlign: "center",
    padding: 60,
    background: "rgba(255,255,255,0.97)",
    borderRadius: 24,
    boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
  },
  spinner: {
    width: 48,
    height: 48,
    border: "5px solid #e5e7eb",
    borderTop: "5px solid #667eea",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
    margin: "0 auto",
  },
  errorBox: {
    padding: 16,
    background: "linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)",
    border: "2px solid #ef4444",
    borderRadius: 12,
    color: "#991b1b",
    fontWeight: 700,
    marginBottom: 16,
  },
  emptyState: {
    textAlign: "center",
    padding: "60px 24px",
    background: "rgba(255,255,255,0.97)",
    borderRadius: 24,
    boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: 20,
  },
  roomCard: {
    borderRadius: 20,
    overflow: "hidden",
    background: "white",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
    transition: "all 0.3s ease",
  },
  imageWrap: {
    position: "relative",
    height: 200,
    background: "#eee",
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  },
  typeBadge: {
    position: "absolute",
    top: 12,
    left: 12,
    background: "rgba(17,17,17,0.85)",
    color: "white",
    padding: "6px 12px",
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 800,
  },
  guestBadge: {
    position: "absolute",
    top: 12,
    right: 12,
    background: "rgba(255,255,255,0.92)",
    color: "#374151",
    padding: "6px 10px",
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 700,
  },
  roomBody: {
    padding: 20,
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  roomTitle: {
    fontWeight: 800,
    fontSize: 18,
    color: "#111",
  },
  roomDesc: {
    color: "#6b7280",
    lineHeight: 1.6,
    fontSize: 14,
    minHeight: 44,
  },
  priceRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-end",
    flexWrap: "wrap",
    gap: 4,
  },
  priceAmount: {
    fontWeight: 900,
    fontSize: 22,
    color: "#111",
  },
  priceLabel: {
    fontWeight: 600,
    fontSize: 13,
    color: "#9ca3af",
  },
  totalPreview: {
    fontSize: 13,
    color: "#667eea",
    fontWeight: 700,
    background: "#eef2ff",
    padding: "4px 10px",
    borderRadius: 8,
  },
  bookBtn: {
    width: "100%",
    padding: "13px 0",
    borderRadius: 12,
    border: "none",
    cursor: "pointer",
    fontWeight: 800,
    fontSize: 15,
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 12px rgba(102,126,234,0.3)",
    marginTop: 4,
  },
  smallNote: {
    marginTop: 20,
    textAlign: "center",
    fontSize: 13,
    color: "rgba(255,255,255,0.75)",
    fontWeight: 500,
  },
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.6)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
    padding: 16,
    backdropFilter: "blur(4px)",
  },
  modal: {
    background: "white",
    borderRadius: 24,
    width: "100%",
    maxWidth: 520,
    maxHeight: "90vh",
    overflowY: "auto",
    boxShadow: "0 30px 80px rgba(0,0,0,0.3)",
  },
  modalHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 24px 16px",
    borderBottom: "2px solid #f3f4f6",
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 800,
    color: "#111",
  },
  closeBtn: {
    background: "#f3f4f6",
    border: "none",
    borderRadius: 8,
    width: 32,
    height: 32,
    cursor: "pointer",
    fontWeight: 700,
    fontSize: 14,
    color: "#374151",
  },
  modalImage: {
    width: "100%",
    height: 200,
    objectFit: "cover",
  },
  modalBody: {
    padding: 24,
  },
  modalRoomName: {
    fontSize: 20,
    fontWeight: 800,
    color: "#111",
    marginBottom: 16,
  },
  modalInfoGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 12,
    marginBottom: 20,
  },
  modalInfoItem: {
    display: "flex",
    flexDirection: "column",
    gap: 4,
    background: "#f9fafb",
    padding: "12px 14px",
    borderRadius: 12,
  },
  modalInfoLabel: {
    fontSize: 11,
    fontWeight: 700,
    color: "#9ca3af",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  modalInfoValue: {
    fontSize: 14,
    fontWeight: 700,
    color: "#111",
  },
  totalBox: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "linear-gradient(135deg, #eef2ff 0%, #e0e7ff 100%)",
    border: "2px solid #667eea",
    borderRadius: 16,
    padding: "16px 20px",
    marginBottom: 20,
  },
  totalLabel: {
    fontSize: 15,
    fontWeight: 700,
    color: "#4338ca",
  },
  totalAmount: {
    fontSize: 28,
    fontWeight: 900,
    color: "#4338ca",
  },
  modalError: {
    padding: 12,
    background: "linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)",
    border: "2px solid #ef4444",
    borderRadius: 12,
    color: "#991b1b",
    fontWeight: 700,
    marginBottom: 16,
  },
  modalActions: {
    display: "flex",
    gap: 12,
  },
  cancelModalBtn: {
    flex: 1,
    padding: "14px 0",
    borderRadius: 12,
    border: "2px solid #e5e7eb",
    background: "white",
    cursor: "pointer",
    fontWeight: 700,
    fontSize: 14,
    color: "#374151",
  },
  confirmBtn: {
    flex: 2,
    padding: "14px 0",
    borderRadius: 12,
    border: "none",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    cursor: "pointer",
    fontWeight: 800,
    fontSize: 14,
    boxShadow: "0 4px 12px rgba(102,126,234,0.3)",
  },
  successHeader: {
    textAlign: "center",
    padding: "32px 24px 16px",
    borderBottom: "2px solid #f3f4f6",
  },
  successTitle: {
    fontSize: 22,
    fontWeight: 900,
    color: "#065f46",
  },
  successDetails: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
    marginBottom: 20,
  },
  successRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 14px",
    background: "#f9fafb",
    borderRadius: 10,
    fontSize: 14,
    color: "#374151",
  },
};