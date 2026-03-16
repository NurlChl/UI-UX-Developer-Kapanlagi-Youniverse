import { Link } from "react-router-dom";
function HeadlineBanner() {
  const styles = {
    container: {
      maxWidth: "950px",
      margin: "10px auto",
      padding: "10px 16px",
      backgroundColor: "#f3f4f6",
      borderRadius: "10px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
    },

    leftSection: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
    },

    bar: {
      width: "4px",
      height: "18px",
      backgroundColor: "#7c3aed",
      borderRadius: "2px",
    },

    label: {
      color: "#7c3aed",
      fontWeight: "700",
      fontSize: "13px",
    },

    title: {
      fontSize: "13px",
      color: "#333",
    },

    button: {
      border: "none",
      background: "transparent",
      color: "#7c3aed",
      fontWeight: "600",
      cursor: "pointer",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.leftSection}>
        <div style={styles.bar}></div>

        <span style={styles.label}>HEADLINE HARI INI:</span>

        <span style={styles.title}>
          Gelombang Baru Covid-19 di Indonesia, Bagaimana Langkah Penanganannya?
        </span>
      </div>

      <Link to="/detail">
        <button style={styles.button}>Selengkapnya →</button>
      </Link>
    </div>
  );
}

export default HeadlineBanner;
