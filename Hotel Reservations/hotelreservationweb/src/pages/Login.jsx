import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../api";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await loginUser({ email, password });
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      navigate("/home");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.leftPanel}>
          <h1 style={styles.welcomeTitle}>Καλώς ήρθες πίσω! 👋</h1>
          <p style={styles.welcomeText}>
            Συνδέσου για να διαχειριστείς τις κρατήσεις σου και να ανακαλύψεις υπέροχα δωμάτια.
          </p>
          <div style={styles.decorCircle1}></div>
          <div style={styles.decorCircle2}></div>
        </div>

        <form style={styles.card} onSubmit={handleSubmit}>
          <div style={styles.logoContainer}>
            <div style={styles.logo}>🏨</div>
          </div>

          <h2 style={styles.title}>Σύνδεση</h2>
          <p style={styles.subtitle}>Εισήγαγε τα στοιχεία σου για να συνεχίσεις</p>

          <div style={styles.inputGroup}>
            <label style={styles.label}>📧 Email</label>
            <input
              style={styles.input}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              placeholder="you@example.com"
              onFocus={(e) => e.target.style.borderColor = "#667eea"}
              onBlur={(e) => e.target.style.borderColor = "#e5e7eb"}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>🔒 Κωδικός</label>
            <input
              style={styles.input}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              placeholder="••••••••"
              onFocus={(e) => e.target.style.borderColor = "#667eea"}
              onBlur={(e) => e.target.style.borderColor = "#e5e7eb"}
            />
          </div>

          {error && (
            <div style={styles.errorBox}>
              ⚠️ {error}
            </div>
          )}

          <button 
            style={styles.primaryBtn} 
            type="submit" 
            disabled={loading}
            onMouseEnter={(e) => {
              if (!loading) {
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = "0 8px 24px rgba(102, 126, 234, 0.4)";
              }
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "0 4px 12px rgba(102, 126, 234, 0.3)";
            }}
          >
            {loading ? "⏳ Σύνδεση σε εξέλιξη..." : "🚀 Σύνδεση"}
          </button>

          <p style={styles.text}>
            Δεν έχεις λογαριασμό; <Link to="/register" style={styles.link}>Δημιούργησε έναν τώρα</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

const styles = {
  page: { 
    minHeight: "100vh", 
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    padding: 24,
  },
  container: {
    display: "flex",
    maxWidth: 1100,
    width: "100%",
    gap: 0,
    boxShadow: "0 20px 80px rgba(0, 0, 0, 0.3)",
    borderRadius: 24,
    overflow: "hidden",
  },
  leftPanel: {
    flex: 1,
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    padding: 60,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    position: "relative",
    overflow: "hidden",
  },
  welcomeTitle: {
    fontSize: 42,
    fontWeight: 900,
    color: "white",
    margin: 0,
    marginBottom: 16,
    lineHeight: 1.2,
    position: "relative",
    zIndex: 2,
  },
  welcomeText: {
    fontSize: 18,
    color: "rgba(255, 255, 255, 0.9)",
    lineHeight: 1.7,
    margin: 0,
    position: "relative",
    zIndex: 2,
  },
  decorCircle1: {
    position: "absolute",
    width: 300,
    height: 300,
    borderRadius: "50%",
    background: "rgba(255, 255, 255, 0.1)",
    top: -100,
    right: -100,
  },
  decorCircle2: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: "50%",
    background: "rgba(255, 255, 255, 0.08)",
    bottom: -50,
    left: -50,
  },
  card: { 
    flex: 1,
    maxWidth: 480,
    padding: 48,
    background: "white",
    display: "flex",
    flexDirection: "column",
  },
  logoContainer: {
    textAlign: "center",
    marginBottom: 24,
  },
  logo: {
    fontSize: 64,
    display: "inline-block",
    animation: "float 3s ease-in-out infinite",
  },
  title: { 
    margin: 0, 
    marginBottom: 8,
    fontSize: 32,
    fontWeight: 900,
    textAlign: "center",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  subtitle: { 
    marginTop: 0, 
    marginBottom: 32, 
    color: "#6b7280",
    fontSize: 15,
    textAlign: "center",
    lineHeight: 1.6,
  },
  inputGroup: {
    marginBottom: 20,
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
    background: "#f9fafb",
  },
  errorBox: { 
    background: "linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)",
    border: "2px solid #ef4444", 
    padding: 14, 
    borderRadius: 12, 
    marginBottom: 20,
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
    boxShadow: "0 4px 12px rgba(102, 126, 234, 0.3)",
  },
  text: { 
    marginTop: 24,
    fontSize: 14,
    textAlign: "center",
    color: "#6b7280",
  },
  link: {
    color: "#667eea",
    fontWeight: 700,
    textDecoration: "none",
    transition: "all 0.3s ease",
  },
};