import logo from "../src/assets/logo_transparent.png";

export default function HeaderForAll() {
  return (
    <nav style={styles.navbar}>
      <div style={styles.navbarLeft}>
        <a href="/" style={styles.navLink}>
          <img src={logo} alt="Logo" style={styles.navbarLogo} />
        </a>
        <div>
          <span style={styles.companyName}>LOF Adaptive Skiers</span>
          <br />
          <span style={styles.tagline}>Soar Beyond The Boundaries!</span>
        </div>
      </div>
      <div style={styles.navbarCenter}>
        <a href="/" style={styles.navLink}>
          Home
        </a>
        <a href="/timesheet" style={styles.navLink}>
          Timesheets
        </a>

        <a href="/resources" style={styles.navLink}>
          Resources
        </a>
        <a href="/feedback" style={styles.navLink}>
          Feedback
        </a>
        <a href="/login" style={styles.navLink}>
          Login
        </a>
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 20px",
    backgroundColor: "#fff",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
  },
  navbarLeft: {
    display: "flex",
    alignItems: "center",
  },
  navbarLogo: {
    width: "7em",
    height: "auto",
    marginRight: "15px",
  },
  companyName: {
    fontSize: "24px",
    fontWeight: "bold",
    color: "#2d4a8b",
  },
  tagline: {
    fontSize: "14px",
    fontStyle: "italic",
    color: "#2d4a8b",
  },
  navbarCenter: {
    display: "flex",
    gap: "20px",
  },
  navLink: {
    textDecoration: "none",
    color: "#333",
    fontSize: "16px",
    transition: "color 0.3s ease",
  },
};
