import { useNavigate } from "react-router-dom";

export default function About() {
  const navigate = useNavigate();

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

      <div style={styles.wrap}>
      <div style={styles.card}>
        <div style={styles.cardHeader}>
          <div style={styles.iconLarge}>ℹ️</div>
          <h1 style={styles.title}>Πληροφορίες</h1>
          <p style={styles.subtitle}>Όλα όσα πρέπει να ξέρεις για την εφαρμογή μας</p>
        </div>

        <div style={styles.content}>
          <div style={styles.section}>
            <div style={styles.sectionIcon}>🎯</div>
            <h3 style={styles.sectionTitle}>Σκοπός της Εφαρμογής</h3>
            <p style={styles.p}>
              Η εφαρμογή αυτή σου επιτρέπει να αναζητάς διαθέσιμες ημερομηνίες και να διαχειρίζεσαι τις
              κρατήσεις σου εύκολα και γρήγορα, με ασφάλεια και αξιοπιστία.
            </p>
          </div>

          <div style={styles.divider}></div>

          <div style={styles.section}>
            <div style={styles.sectionIcon}>📖</div>
            <h3 style={styles.sectionTitle}>Οδηγός Χρήσης</h3>
            <div style={styles.steps}>
              <div style={styles.step}>
                <div style={styles.stepNumber}>1</div>
                <div style={styles.stepContent}>
                  <div style={styles.stepTitle}>Αναζήτηση Δωματίων</div>
                  <div style={styles.stepText}>
                    Από την αρχική σελίδα επιλέγεις ημερομηνίες άφιξης και αναχώρησης για να δεις τα διαθέσιμα δωμάτια.
                  </div>
                </div>
              </div>

              <div style={styles.step}>
                <div style={styles.stepNumber}>2</div>
                <div style={styles.stepContent}>
                  <div style={styles.stepTitle}>Κράτηση Δωματίου</div>
                  <div style={styles.stepText}>
                    Επιλέγεις το δωμάτιο που σου αρέσει και ολοκληρώνεις την κράτηση με ένα κλικ.
                  </div>
                </div>
              </div>

              <div style={styles.step}>
                <div style={styles.stepNumber}>3</div>
                <div style={styles.stepContent}>
                  <div style={styles.stepTitle}>Διαχείριση Κρατήσεων</div>
                  <div style={styles.stepText}>
                    Στις «Κρατήσεις μου» βλέπεις το ιστορικό και μπορείς να ακυρώσεις κρατήσεις εάν χρειαστεί.
                  </div>
                </div>
              </div>

              <div style={styles.step}>
                <div style={styles.stepNumber}>4</div>
                <div style={styles.stepContent}>
                  <div style={styles.stepTitle}>Ενημέρωση Προφίλ</div>
                  <div style={styles.stepText}>
                    Στο «Προφίλ μου» μπορείς να ενημερώσεις τα στοιχεία σου και να αλλάξεις τον κωδικό σου.
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div style={styles.divider}></div>

          <div style={styles.section}>
            <div style={styles.sectionIcon}>✨</div>
            <h3 style={styles.sectionTitle}>Χαρακτηριστικά</h3>
            <div style={styles.features}>
              <div style={styles.feature}>
                <div style={styles.featureIcon}>🔒</div>
                <div style={styles.featureTitle}>Ασφαλής Πλατφόρμα</div>
              </div>
              <div style={styles.feature}>
                <div style={styles.featureIcon}>⚡</div>
                <div style={styles.featureTitle}>Γρήγορη Κράτηση</div>
              </div>
              <div style={styles.feature}>
                <div style={styles.featureIcon}>📱</div>
                <div style={styles.featureTitle}>Responsive Design</div>
              </div>
              <div style={styles.feature}>
                <div style={styles.featureIcon}>🎨</div>
                <div style={styles.featureTitle}>Όμορφη Διεπαφή</div>
              </div>
            </div>
          </div>
        </div>

        <button 
          style={styles.bottomBtn} 
          onClick={() => navigate("/home")}
          onMouseEnter={(e) => {
            e.target.style.transform = "translateY(-2px)";
            e.target.style.boxShadow = "0 8px 24px rgba(102, 126, 234, 0.4)";
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = "translateY(0)";
            e.target.style.boxShadow = "0 4px 12px rgba(102, 126, 234, 0.3)";
          }}
        >
          ← Επιστροφή στην Αρχική
        </button>
      </div>
      </div>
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
  wrap: {
    display: "flex",
    justifyContent: "center",
    padding: "40px 24px",
  },
  card: { 
    width: 900,
    maxWidth: "96vw",
    background: "white",
    borderRadius: 24,
    padding: 48,
    boxShadow: "0 20px 80px rgba(0, 0, 0, 0.2)",
    animation: "fadeInUp 0.6s ease",
  },
  cardHeader: {
    textAlign: "center",
    marginBottom: 48,
  },
  iconLarge: {
    fontSize: 80,
    marginBottom: 16,
    animation: "float 3s ease-in-out infinite",
  },
  title: {
    margin: 0,
    fontSize: 42,
    fontWeight: 900,
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    marginBottom: 12,
  },
  subtitle: {
    margin: 0,
    fontSize: 18,
    color: "#6b7280",
    fontWeight: 500,
  },
  content: {
    marginBottom: 32,
  },
  section: {
    marginBottom: 32,
  },
  sectionIcon: {
    fontSize: 36,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 800,
    marginBottom: 16,
    color: "#111",
  },
  p: { 
    lineHeight: 1.8,
    marginTop: 0,
    fontSize: 16,
    color: "#4b5563",
  },
  divider: {
    height: 2,
    background: "linear-gradient(90deg, transparent, #e5e7eb, transparent)",
    margin: "32px 0",
  },
  steps: {
    display: "flex",
    flexDirection: "column",
    gap: 20,
  },
  step: {
    display: "flex",
    gap: 20,
    padding: 20,
    background: "#f9fafb",
    borderRadius: 16,
    transition: "all 0.3s ease",
    border: "2px solid transparent",
  },
  stepNumber: {
    width: 48,
    height: 48,
    borderRadius: "50%",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 20,
    fontWeight: 800,
    flexShrink: 0,
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 18,
    fontWeight: 700,
    marginBottom: 6,
    color: "#111",
  },
  stepText: {
    fontSize: 15,
    lineHeight: 1.6,
    color: "#6b7280",
  },
  features: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 16,
  },
  feature: {
    padding: 20,
    background: "#f9fafb",
    borderRadius: 16,
    textAlign: "center",
    transition: "all 0.3s ease",
  },
  featureIcon: {
    fontSize: 40,
    marginBottom: 12,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: 700,
    marginBottom: 6,
    color: "#111",
  },
  featureText: {
    fontSize: 14,
    color: "#6b7280",
  },
  bottomBtn: { 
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
};