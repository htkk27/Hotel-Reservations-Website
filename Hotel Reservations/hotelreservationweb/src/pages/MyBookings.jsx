import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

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

function getRoomImage(roomNumber, index = 0) {
  return ROOM_IMAGES[String(roomNumber)] || FALLBACK_IMAGES[index % 4];
}

export default function MyBookings() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchBookings();
  }, );

  const fetchBookings = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/login");
        return;
      }

      const res = await fetch("http://localhost:5000/api/reservations", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        const data = await res.json();
        setBookings(data);
      } else {
        setError("Δεν ήταν δυνατή η ανάκτηση των κρατήσεων.");
      }
    } catch (err) {
      setError("Σφάλμα σύνδεσης με τον server.");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (id) => {
    if (!window.confirm("Είσαι σίγουρος ότι θέλεις να ακυρώσεις αυτή την κράτηση;")) return;

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:5000/api/reservations/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        alert("Η κράτηση ακυρώθηκε επιτυχώς!");
        fetchBookings();
      } else {
        alert("Σφάλμα κατά την ακύρωση.");
      }
    } catch (err) {
      alert("Σφάλμα σύνδεσης.");
    }
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString("el-GR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const getStatusBadge = (status) => {
    const badges = {
      confirmed: { text: "Επιβεβαιωμένη", color: "#10b981" },
      pending: { text: "Εκκρεμεί", color: "#f59e0b" },
      cancelled: { text: "Ακυρωμένη", color: "#ef4444" },
    };
    const badge = badges[status] || badges.pending;
    return <span style={{ ...styles.badge, background: badge.color }}>{badge.text}</span>;
  };

  return (
    <div style={styles.page}>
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
        <div style={styles.heroSection}>
          <h1 style={styles.heroTitle}>📋 Οι Κρατήσεις Μου</h1>
          <p style={styles.heroSubtitle}>
            Εδώ θα βρεις όλες τις κρατήσεις που έχεις κάνει
            {user.email ? <> με τον λογαριασμό <b style={{ color: "white" }}>{user.email}</b></> : null}.
          </p>
        </div>

        <div style={styles.card}>
          {loading && (
            <div style={styles.loading}>
              <div style={styles.spinner}></div>
              <p style={{ marginTop: 16, color: "#666", fontWeight: 600 }}>Φόρτωση...</p>
            </div>
          )}

          {error && (
            <div style={styles.errorBox}>⚠️ {error}</div>
          )}

          {!loading && bookings.length === 0 && !error && (
            <div style={styles.emptyState}>
              <div style={styles.emptyIcon}>🏨</div>
              <div style={styles.emptyTitle}>Δεν υπάρχουν κρατήσεις</div>
              <div style={styles.emptyText}>Κάνε αναζήτηση για να βρεις το ιδανικό δωμάτιο!</div>
            </div>
          )}

          {!loading && bookings.length > 0 && (
            <div style={styles.bookingsList}>
              {bookings.map((b, idx) => (
                <div key={b.id} style={styles.bookingCard}>
                  <img src={getRoomImage(b.roomNumber, idx)} alt={b.type} style={styles.image} />
                  <div style={styles.info}>
                    <div style={styles.bookingHeader}>
                      <h3 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: "#111" }}>Δωμάτιο {b.roomNumber}</h3>
                      {getStatusBadge(b.status)}
                    </div>
                    <p style={styles.type}>{b.type}</p>
                    <div style={styles.dates}>
                      <div style={styles.dateItem}>
                        <span style={styles.dateLabel}>📅 Check-in</span>
                        <span style={styles.dateValue}>{formatDate(b.checkIn)}</span>
                      </div>
                      <div style={styles.dateItem}>
                        <span style={styles.dateLabel}>📅 Check-out</span>
                        <span style={styles.dateValue}>{formatDate(b.checkOut)}</span>
                      </div>
                    </div>
                    <div style={styles.price}>
                      💶 <strong>Τιμή ανά διανυκτέρευση:</strong> €{b.pricePerNight}
                    </div>
                    {b.checkIn && b.checkOut && (() => {
                      const nights = Math.max(0, Math.round((new Date(b.checkOut) - new Date(b.checkIn)) / (1000 * 60 * 60 * 24)));
                      const total  = (Number(b.pricePerNight || 0) * nights).toFixed(2);
                      return (
                        <div style={styles.totalBox}>
                          <span style={styles.totalLabel}>🧾 Συνολική Χρέωση</span>
                          <span style={styles.totalAmount}>{total}€</span>
                          <span style={styles.totalNights}>({nights} {nights === 1 ? "βράδυ" : "βράδια"})</span>
                        </div>
                      );
                    })()}
                    {b.status === "confirmed" && (
                      <button
                        style={styles.cancelBtn}
                        onClick={() => handleCancel(b.id)}
                        onMouseEnter={(e) => { e.target.style.background = "#fee2e2"; }}
                        onMouseLeave={(e) => { e.target.style.background = "white"; }}
                      >
                        ✕ Ακύρωση Κράτησης
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div style={styles.actions}>
            <button
              style={styles.primaryBtn}
              onClick={() => navigate("/home")}
              onMouseEnter={(e) => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 8px 24px rgba(102,126,234,0.4)"; }}
              onMouseLeave={(e) => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "0 4px 12px rgba(102,126,234,0.3)"; }}
            >
              🔍 Νέα Αναζήτηση
            </button>
            <button
              style={styles.secondaryBtn}
              onClick={() => navigate("/profile")}
              onMouseEnter={(e) => { e.target.style.transform = "translateY(-2px)"; }}
              onMouseLeave={(e) => { e.target.style.transform = "translateY(0)"; }}
            >
              👤 Το Προφίλ Μου
            </button>
          </div>
        </div>
      </main>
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
    background: "rgba(255, 255, 255, 0.95)",
    backdropFilter: "blur(10px)",
    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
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
    fontSize: 42,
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
  card: {
    width: 900,
    maxWidth: "96vw",
    background: "rgba(255,255,255,0.97)",
    borderRadius: 24,
    padding: 32,
    boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
    border: "1px solid rgba(255,255,255,0.3)",
  },
  loading: {
    textAlign: "center",
    padding: 40,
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
    padding: "48px 24px",
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: 800,
    color: "#111",
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 15,
    color: "#6b7280",
    lineHeight: 1.6,
  },
  bookingsList: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
    marginBottom: 24,
  },
  bookingCard: {
    display: "flex",
    gap: 20,
    padding: 20,
    border: "2px solid #e5e7eb",
    borderRadius: 16,
    background: "#f9fafb",
    transition: "all 0.3s ease",
  },
  image: {
    width: 180,
    height: 140,
    borderRadius: 12,
    objectFit: "cover",
    flexShrink: 0,
  },
  info: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  bookingHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  type: {
    margin: 0,
    color: "#6b7280",
    fontSize: 14,
    fontWeight: 500,
  },
  dates: {
    display: "flex",
    gap: 24,
  },
  dateItem: {
    display: "flex",
    flexDirection: "column",
    gap: 2,
  },
  dateLabel: {
    fontSize: 11,
    fontWeight: 700,
    color: "#9ca3af",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  dateValue: {
    fontSize: 14,
    fontWeight: 600,
    color: "#111",
  },
  price: {
    fontSize: 14,
    color: "#374151",
    fontWeight: 600,
  },
  totalBox: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    background: "linear-gradient(135deg, #eef2ff 0%, #e0e7ff 100%)",
    border: "2px solid #667eea",
    borderRadius: 12,
    padding: "10px 16px",
  },
  totalLabel: {
    fontSize: 13,
    fontWeight: 700,
    color: "#4338ca",
    flex: 1,
  },
  totalAmount: {
    fontSize: 20,
    fontWeight: 900,
    color: "#4338ca",
  },
  totalNights: {
    fontSize: 12,
    color: "#6366f1",
    fontWeight: 600,
  },
  badge: {
    padding: "5px 14px",
    borderRadius: 20,
    color: "white",
    fontSize: 12,
    fontWeight: 700,
    letterSpacing: 0.3,
  },
  cancelBtn: {
    marginTop: 4,
    padding: "8px 16px",
    borderRadius: 10,
    border: "2px solid #ef4444",
    background: "white",
    color: "#ef4444",
    cursor: "pointer",
    fontWeight: 700,
    fontSize: 13,
    alignSelf: "flex-start",
    transition: "all 0.3s ease",
  },
  actions: {
    display: "flex",
    gap: 12,
    marginTop: 8,
    flexWrap: "wrap",
  },
  primaryBtn: {
    padding: "14px 28px",
    borderRadius: 12,
    border: "none",
    cursor: "pointer",
    fontWeight: 800,
    fontSize: 15,
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 12px rgba(102,126,234,0.3)",
  },
  secondaryBtn: {
    padding: "14px 28px",
    borderRadius: 12,
    border: "2px solid #e5e7eb",
    cursor: "pointer",
    fontWeight: 800,
    fontSize: 15,
    background: "white",
    color: "#374151",
    transition: "all 0.3s ease",
  },
};