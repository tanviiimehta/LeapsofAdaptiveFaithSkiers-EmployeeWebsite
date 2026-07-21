export default function FooterForAll() {
  return (
    <footer style={styles.footer}>
      <div style={styles.footerLeft}>
        <div>
          <span style={styles.companyName}>LOF Adaptive Skiers</span>
          <br />
          <span style={styles.tagline}>Soar Beyond The Boundaries!</span>
        </div>
      </div>
      <div style={styles.footerCenter}>
        <a href="/" style={styles.footerLink}>
          Home
        </a>
        <span style={styles.separator}>|</span>
        <a href="/timesheet" style={styles.footerLink}>
          Timesheets
        </a>
        <span style={styles.separator}>|</span>
        <a href="/schedule" style={styles.footerLink}>
          Schedule
        </a>
        <span style={styles.separator}>|</span>
        <a href="/resources" style={styles.footerLink}>
          Resources
        </a>
      </div>
      <div style={styles.footerRight}>
        <p style={styles.contactInfo}>Contact: info@lofadaptiveskiers.org</p>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    bottom: 0,
    left: 0,
    right: 0,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 20px",
    backgroundColor: "#2d4a8b",
    color: "#fff",
    boxShadow: "0 -4px 8px rgba(0, 0, 0, 0.1)",
    zIndex: 1000,
  },
  footerLeft: {
    display: "flex",
    alignItems: "center",
  },
  footerLogo: {
    width: "35px",
    height: "auto",
    marginRight: "10px",
  },
  companyName: {
    fontSize: "16px",
    fontWeight: "bold",
    color: "#fff",
  },
  tagline: {
    fontSize: "12px",
    fontStyle: "italic",
    color: "#fff",
  },
  footerCenter: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    fontSize: "14px",
  },
  footerLink: {
    textDecoration: "none",
    color: "#fff",
    fontSize: "14px",
    transition: "color 0.3s ease",
  },
  separator: {
    color: "#fff",
    margin: "0 5px",
  },
  footerRight: {
    fontSize: "14px",
  },
  contactInfo: {
    margin: 0,
    fontSize: "14px",
    color: "#fff",
  },
};
