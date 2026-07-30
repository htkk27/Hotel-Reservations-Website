import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(today);
  const [error, setError] = useState("");

  function handleSearch(e) {
    e.preventDefault();
    setError("");

    if (!checkIn || !checkOut) {
      setError("Παρακαλώ επίλεξε και τις δύο ημερομηνίες.");
      return;
    }
    if (checkOut < checkIn) {
      setError("Η ημερομηνία αναχώρησης δεν μπορεί να είναι πριν από την άφιξη.");
      return;
    }

    navigate(`/search?checkIn=${checkIn}&checkOut=${checkOut}`);
  }

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  }

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={styles.brand} onClick={() => navigate("/home")} role="button" tabIndex={0}>
          🏨 Hotel Reservation
        </div>

        <div style={styles.topRight}>
          <button 
            style={{ ...styles.btn, ...styles.btnInfo }} 
            onClick={() => navigate("/about")}
            onMouseEnter={(e) => e.target.style.transform = "translateY(-2px)"}
            onMouseLeave={(e) => e.target.style.transform = "translateY(0)"}
          >
            ℹ️ Πληροφορίες
          </button>

          <button 
            style={{ ...styles.btn, ...styles.btnBookings }} 
            onClick={() => navigate("/my-bookings")}
            onMouseEnter={(e) => e.target.style.transform = "translateY(-2px)"}
            onMouseLeave={(e) => e.target.style.transform = "translateY(0)"}
          >
            📋 Οι κρατήσεις μου
          </button>

          <button 
            style={{ ...styles.btn, ...styles.btnProfile }} 
            onClick={() => navigate("/profile")}
            onMouseEnter={(e) => e.target.style.transform = "translateY(-2px)"}
            onMouseLeave={(e) => e.target.style.transform = "translateY(0)"}
          >
            👤 Το προφίλ μου
          </button>

          <button 
            style={{ ...styles.btn, ...styles.btnLogout }} 
            onClick={logout}
            onMouseEnter={(e) => {
              e.target.style.transform = "translateY(-2px)";
              e.target.style.background = "#222";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "translateY(0)";
              e.target.style.background = "#111";
            }}
          >
            🚪 Αποσύνδεση
          </button>
        </div>
      </header>

      <main style={styles.main}>
        <div style={styles.hero}>
          <h1 style={styles.heroTitle}>Βρες το ιδανικό δωμάτιο στην Κεφαλονιά</h1>
          <p style={styles.heroSubtitle}>Αναζήτησε διαθεσιμότητα και κάνε κράτηση σε λίγα κλικ</p>
        </div>

        <form onSubmit={handleSearch} style={styles.card}>
          <h2 style={styles.title}>🔍 Αναζήτηση διαθεσιμότητας</h2>
          <p style={styles.subtitle}>
            Επίλεξε ημερομηνίες άφιξης και αναχώρησης για να δεις διαθέσιμα δωμάτια.
          </p>

         <div style={{ ...styles.row, gap: "24px" }}>
            <div style={styles.field}>
              <label style={styles.label}>📅 Ημερομηνία άφιξης (Check-in)</label>
              <input 
                type="date" 
                value={checkIn} 
                onChange={(e) => setCheckIn(e.target.value)} 
                style={styles.input}
                onFocus={(e) => e.target.style.borderColor = "#4f46e5"}
                onBlur={(e) => e.target.style.borderColor = "#e5e7eb"}
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label}>📅 Ημερομηνία αναχώρησης (Check-out)</label>
              <input 
                type="date" 
                value={checkOut} 
                onChange={(e) => setCheckOut(e.target.value)} 
                style={styles.input}
                onFocus={(e) => e.target.style.borderColor = "#4f46e5"}
                onBlur={(e) => e.target.style.borderColor = "#e5e7eb"}
              />
            </div>
          </div>

          {error && (
            <div style={styles.errorBox}>
              ⚠️ {error}
            </div>
          )}

          <button 
            type="submit" 
            style={styles.primaryBtn}
            onMouseEnter={(e) => {
              e.target.style.transform = "translateY(-2px)";
              e.target.style.boxShadow = "0 8px 20px rgba(79, 70, 229, 0.4)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "0 4px 12px rgba(79, 70, 229, 0.3)";
            }}
          >
            🔎 Αναζήτηση Δωματίων
          </button>
        </form>

        <div style={styles.features}>
          <div style={styles.feature}>
            <div style={styles.featureIcon}>✨</div>
            <div style={styles.featureTitle}>Άμεση Επιβεβαίωση</div>
          </div>
          <div style={styles.feature}>
            <div style={styles.featureIcon}>🔒</div>
            <div style={styles.featureTitle}>Ασφαλής Πληρωμή</div>
          </div>
          <div style={styles.feature}>
            <div style={styles.featureIcon}>💎</div>
            <div style={styles.featureTitle}>Καλύτερες Τιμές</div>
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
    position: "relative",
  },
  header: {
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
    transition: "all 0.3s ease",
  },
  topRight: { 
    display: "flex", 
    gap: 10, 
    alignItems: "center", 
    flexWrap: "wrap" 
  },
  btn: {
    padding: "10px 16px",
    borderRadius: 12,
    border: "none",
    cursor: "pointer",
    fontSize: 13,
    fontWeight: 700,
    transition: "all 0.3s ease",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
  },
  btnInfo: { 
    background: "linear-gradient(135deg, #e0e7ff 0%, #c7d2fe 100%)",
    color: "#4338ca",
  },
  btnBookings: { 
    background: "linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)",
    color: "#065f46",
  },
  btnProfile: { 
    background: "linear-gradient(135deg, #fed7aa 0%, #fdba74 100%)",
    color: "#92400e",
  },
  btnLogout: { 
    background: "#111", 
    color: "white",
    transition: "all 0.3s ease",
  },
  main: { 
    minHeight: "calc(100vh - 70px)", 
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "40px 24px",
  },
  hero: {
    textAlign: "center",
    marginBottom: 40,
    animation: "fadeInDown 0.8s ease",
  },
  heroTitle: {
    fontSize: 48,
    fontWeight: 900,
    color: "white",
    margin: 0,
    marginBottom: 12,
    textShadow: "0 4px 20px rgba(0, 0, 0, 0.2)",
    letterSpacing: -1,
  },
  heroSubtitle: {
    fontSize: 18,
    color: "rgba(255, 255, 255, 0.9)",
    margin: 0,
    fontWeight: 500,
  },
  card: {
    width: 680,
    maxWidth: "92vw",
    padding: "40px 40px",
    borderRadius: 24,
    background: "rgba(255, 255, 255, 0.95)",
    backdropFilter: "blur(10px)",
    boxShadow: "0 20px 60px rgba(0, 0, 0, 0.2)",
    animation: "fadeInUp 0.8s ease",
    border: "1px solid rgba(255, 255, 255, 0.3)",
  },
  title: { 
    margin: 0, 
    marginBottom: 8,
    fontSize: 28,
    fontWeight: 800,
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  subtitle: { 
    marginTop: 0, 
    marginBottom: 24, 
    opacity: 0.7, 
    fontSize: 15,
    lineHeight: 1.6,
  },
  row: { 
    display: "flex", 
    gap: 16, 
    flexWrap: "wrap",
    marginBottom: 16,
  },
  field: { 
    flex: 1, 
    minWidth: 280,
  },
  label: { 
    display: "block",
    fontSize: 13, 
    fontWeight: 700,
    marginBottom: 8,
    color: "#374151",
  },
  input: { 
    width: "100%", 
    padding: 14, 
    borderRadius: 12, 
    border: "2px solid #e5e7eb", 
    outline: "none",
    fontSize: 15,
    transition: "all 0.3s ease",
    background: "white",
    boxSizing: "border-box",
  },
  errorBox: { 
    background: "linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)", 
    border: "2px solid #ef4444", 
    padding: 14, 
    borderRadius: 12, 
    marginBottom: 16, 
    fontWeight: 600,
    color: "#991b1b",
    animation: "shake 0.5s ease",
  },
  primaryBtn: { 
    width: "100%", 
    padding: 16, 
    borderRadius: 12, 
    border: "none", 
    cursor: "pointer", 
    fontWeight: 800,
    fontSize: 16,
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 12px rgba(79, 70, 229, 0.3)",
  },
  features: {
    display: "flex",
    gap: 24,
    marginTop: 48,
    flexWrap: "wrap",
    justifyContent: "center",
  },
  feature: {
    width: 200,
    textAlign: "center",
    padding: 24,
    background: "rgba(255, 255, 255, 0.95)",
    borderRadius: 16,
    boxShadow: "0 8px 24px rgba(0, 0, 0, 0.1)",
    transition: "all 0.3s ease",
    cursor: "pointer",
  },
  featureIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: 800,
    marginBottom: 8,
    color: "#111",
  },
  featureText: {
    fontSize: 13,
    color: "#666",
    lineHeight: 1.5,
  },
};