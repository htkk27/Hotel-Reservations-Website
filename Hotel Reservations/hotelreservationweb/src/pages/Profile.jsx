import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { changePassword, getMe, updateMe } from "../api";

export default function Profile() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const data = await getMe();
        const u = data.user;

        setName(u.name || "");
        setEmail(u.email || "");
        setPhone(u.phone || "");

        localStorage.setItem("user", JSON.stringify(u));
      } catch (e) {
        setErr(e.message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  async function onSave(e) {
    e.preventDefault();
    setMsg("");
    setErr("");

    try {
      const data = await updateMe({ name, phone });
      setMsg(data.message || "✅ Τα στοιχεία σου ενημερώθηκαν επιτυχώς!");
      localStorage.setItem("user", JSON.stringify(data.user));
    } catch (e) {
      setErr(e.message);
    }
  }

  async function onChangePass(e) {
    e.preventDefault();
    setMsg("");
    setErr("");

    try {
      const data = await changePassword({ currentPassword, newPassword });
      setMsg(data.message || "✅ Ο κωδικός σου άλλαξε επιτυχώς!");
      setCurrentPassword("");
      setNewPassword("");
    } catch (e) {
      setErr(e.message);
    }
  }

  if (loading) {
    return (
      <div style={styles.loadingPage}>
        <div style={styles.spinner}></div>
        <p style={styles.loadingText}>Φόρτωση...</p>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.wrap}>
        <div style={styles.top}>
          <div>
            <h1 style={styles.mainTitle}>👤 Το Προφίλ Μου</h1>
            <p style={styles.mainSubtitle}>Διαχειρίσου τα στοιχεία και τις ρυθμίσεις του λογαριασμού σου</p>
          </div>
          <button 
            style={styles.backBtn} 
            onClick={() => navigate("/home")}
            onMouseEnter={(e) => {
              e.target.style.transform = "translateY(-2px)";
              e.target.style.boxShadow = "0 6px 16px rgba(0, 0, 0, 0.15)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.1)";
            }}
          >
            ← Επιστροφή
          </button>
        </div>

        {(msg || err) && (
          <div style={{ ...styles.banner, ...(err ? styles.bannerErr : styles.bannerOk) }}>
            {err ? `⚠️ ${err}` : msg}
          </div>
        )}

        <div style={styles.grid}>
          <div style={styles.card}>
            <div style={styles.cardHeader}>
              <div style={styles.cardIcon}>📝</div>
              <div style={styles.cardTitle}>Στοιχεία Λογαριασμού</div>
            </div>

            <form onSubmit={onSave}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Ονοματεπώνυμο</label>
                <input 
                  style={styles.input} 
                  value={name} 
                  onChange={(e) => setName(e.target.value)}
                  onFocus={(e) => e.target.style.borderColor = "#667eea"}
                  onBlur={(e) => e.target.style.borderColor = "#e5e7eb"}
                />
              </div>

              <div style={styles.inputGroup}>
                <label style={styles.label}>Email</label>
                <input 
                  style={{ ...styles.input, ...styles.inputDisabled }} 
                  value={email} 
                  disabled 
                />
                <p style={styles.hint}>🔒 Το email δεν μπορεί να τροποποιηθεί</p>
              </div>

              <div style={styles.inputGroup}>
                <label style={styles.label}>Τηλέφωνο</label>
                <input
                  style={styles.input}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="π.χ. 6912345678"
                  onFocus={(e) => e.target.style.borderColor = "#667eea"}
                  onBlur={(e) => e.target.style.borderColor = "#e5e7eb"}
                />
              </div>

              <button 
                type="submit" 
                style={styles.saveBtn}
                onMouseEnter={(e) => {
                  e.target.style.transform = "translateY(-2px)";
                  e.target.style.boxShadow = "0 6px 20px rgba(16, 185, 129, 0.3)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = "translateY(0)";
                  e.target.style.boxShadow = "0 4px 12px rgba(16, 185, 129, 0.2)";
                }}
              >
                💾 Αποθήκευση Αλλαγών
              </button>
            </form>
          </div>

          <div style={styles.card}>
            <div style={styles.cardHeader}>
              <div style={styles.cardIcon}>🔐</div>
              <div style={styles.cardTitle}>Ασφάλεια</div>
            </div>

            <form onSubmit={onChangePass}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Τρέχων Κωδικός</label>
                <input
                  style={styles.input}
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="••••••••"
                  onFocus={(e) => e.target.style.borderColor = "#667eea"}
                  onBlur={(e) => e.target.style.borderColor = "#e5e7eb"}
                />
              </div>

              <div style={styles.inputGroup}>
                <label style={styles.label}>Νέος Κωδικός</label>
                <input
                  style={styles.input}
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Τουλάχιστον 6 χαρακτήρες"
                  onFocus={(e) => e.target.style.borderColor = "#667eea"}
                  onBlur={(e) => e.target.style.borderColor = "#e5e7eb"}
                />
              </div>

              <button 
                type="submit" 
                style={styles.primaryBtn}
                onMouseEnter={(e) => {
                  e.target.style.transform = "translateY(-2px)";
                  e.target.style.boxShadow = "0 8px 24px rgba(102, 126, 234, 0.4)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = "translateY(0)";
                  e.target.style.boxShadow = "0 4px 12px rgba(102, 126, 234, 0.3)";
                }}
              >
                🔄 Αλλαγή Κωδικού
              </button>

            </form>
          </div>
        </div>

        <div style={styles.infoCards}>
          <div style={styles.infoCard}>
            <div style={styles.infoIcon}>🛡️</div>
            <div style={styles.infoTitle}>Ασφαλής Λογαριασμός</div>
          </div>
          <div style={styles.infoCard}>
            <div style={styles.infoIcon}>📱</div>
            <div style={styles.infoTitle}>Πρόσβαση Παντού</div>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { 
    minHeight: "100vh", 
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    padding: "40px 24px",
  },
  loadingPage: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  },
  spinner: {
    width: 50,
    height: 50,
    border: "5px solid #e5e7eb",
    borderTop: "5px solid #667eea",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
  },
  loadingText: {
    marginTop: 20,
    fontSize: 16,
    fontWeight: 600,
    color: "#666",
  },
  wrap: { 
    maxWidth: 1100, 
    margin: "0 auto",
  },
  top: { 
    display: "flex", 
    alignItems: "flex-start", 
    justifyContent: "space-between", 
    marginBottom: 32,
    flexWrap: "wrap",
    gap: 20,
  },
  mainTitle: {
    margin: 0,
    fontSize: 36,
    fontWeight: 900,
    color: "white",
    textShadow: "0 4px 20px rgba(0, 0, 0, 0.2)",
  },
  mainSubtitle: {
    margin: 0,
    marginTop: 8,
    fontSize: 16,
    color: "rgba(255, 255, 255, 0.85)",
  },
  backBtn: { 
    padding: "12px 20px", 
    borderRadius: 12, 
    border: "none",
    background: "white",
    cursor: "pointer", 
    fontWeight: 700,
    fontSize: 15,
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
    transition: "all 0.3s ease",
  },
  banner: { 
    padding: 16, 
    borderRadius: 16, 
    marginBottom: 24,
    fontWeight: 700,
    fontSize: 15,
    animation: "slideDown 0.5s ease",
  },
  bannerOk: { 
    background: "linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)",
    color: "#065f46",
    border: "2px solid #10b981",
  },
  bannerErr: { 
    background: "linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)",
    color: "#991b1b",
    border: "2px solid #ef4444",
  },
  grid: { 
    display: "grid", 
    gridTemplateColumns: "1fr 1fr", 
    gap: 24,
    marginBottom: 24,
  },
  card: { 
    background: "white",
    borderRadius: 20, 
    padding: 32,
    boxShadow: "0 10px 40px rgba(0, 0, 0, 0.1)",
    transition: "all 0.3s ease",
  },
  cardHeader: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    marginBottom: 24,
    paddingBottom: 16,
    borderBottom: "2px solid #f3f4f6",
  },
  cardIcon: {
    fontSize: 32,
  },
  cardTitle: { 
    fontSize: 22,
    fontWeight: 800,
    color: "#111",
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: { 
    display: "block",
    marginBottom: 8,
    fontSize: 13,
    fontWeight: 700,
    color: "#374151",
  },
  input: { 
    width: "100%", 
    padding: 14,
    borderRadius: 12, 
    border: "2px solid #e5e7eb",
    outline: "none",
    background: "#f9fafb",
    fontSize: 15,
    transition: "all 0.3s ease",
    boxSizing: "border-box",
  },
  inputDisabled: { 
    background: "#f3f4f6",
    color: "#9ca3af",
    cursor: "not-allowed",
  },
  hint: {
    margin: 0,
    marginTop: 6,
    fontSize: 12,
    color: "#6b7280",
    fontStyle: "italic",
  },
  saveBtn: { 
    width: "100%", 
    marginTop: 8,
    padding: 14,
    borderRadius: 12, 
    border: "none",
    cursor: "pointer", 
    fontWeight: 800,
    fontSize: 15,
    background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
    color: "white",
    boxShadow: "0 4px 12px rgba(16, 185, 129, 0.2)",
    transition: "all 0.3s ease",
  },
  primaryBtn: { 
    width: "100%", 
    marginTop: 8,
    padding: 14,
    borderRadius: 12, 
    border: "none",
    cursor: "pointer", 
    fontWeight: 800,
    fontSize: 15,
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    boxShadow: "0 4px 12px rgba(102, 126, 234, 0.3)",
    transition: "all 0.3s ease",
  },
  tip: { 
    marginTop: 16,
    padding: 12,
    fontSize: 13,
    lineHeight: 1.6,
    background: "#fffbeb",
    border: "2px solid #fbbf24",
    borderRadius: 12,
    color: "#92400e",
  },
  infoCards: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 20,
    marginTop: 24,
  },
  infoCard: {
    background: "white",
    padding: 24,
    borderRadius: 16,
    textAlign: "center",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
  },
  infoIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 800,
    marginBottom: 8,
    color: "#111",
  },
  infoText: {
    fontSize: 14,
    color: "#6b7280",
    lineHeight: 1.5,
  },
};