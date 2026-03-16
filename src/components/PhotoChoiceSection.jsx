import photoLarge from "../assets/img/iklan13.png";
import photoSmall1 from "../assets/img/iklan14.png";
import photoSmall2 from "../assets/img/iklan15.png";

function PhotoChoiceSection() {
  const styles = {
    container: {
      maxWidth: "980px",
      margin: "120px auto",
      marginTop: "100px",
    },

    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "20px",
    },

    titleWrapper: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
    },

    bar: {
      width: "4px",
      height: "18px",
      background: "#7c3aed",
    },

    title: {
      fontSize: "18px",
      fontWeight: "700",
    },

    more: {
      color: "#7c3aed",
      cursor: "pointer",
      fontSize: "14px",
    },

    grid: {
      display: "grid",
      gridTemplateColumns: "2fr 1fr",
      gap: "18px",
    },

    largeCard: {
      position: "relative",
    },

    largeImage: {
      width: "100%",
      borderRadius: "12px",
    },

    largeText: {
      position: "absolute",
      bottom: "30px",
      left: "16px",
      color: "#fff",
      fontWeight: "700",
      fontSize: "18px",
      maxWidth: "85%",
      textAlign: "left",
    },

    smallColumn: {
      display: "flex",
      flexDirection: "column",
      gap: "18px",
    },

    smallCard: {
      position: "relative",
    },

    smallImage: {
      width: "100%",
      borderRadius: "12px",
    },

    smallText: {
      position: "absolute",
      bottom: "20px",
      left: "12px",
      color: "#fff",
      fontWeight: "600",
      fontSize: "14px",
      maxWidth: "85%",
      textAlign: "left",
    },

    badge: {
      position: "absolute",
      top: "10px",
      right: "10px",
      background: "rgba(0,0,0,0.6)",
      color: "#fff",
      fontSize: "12px",
      padding: "4px 8px",
      borderRadius: "6px",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.titleWrapper}>
          <div style={styles.bar}></div>
          <h2 style={styles.title}>Foto Pilihan</h2>
        </div>

        <span style={styles.more}>Selengkapnya ›</span>
      </div>

      <div style={styles.grid}>
        <div style={styles.largeCard}>
          <img src={photoLarge} style={styles.largeImage} />

          <div style={styles.badge}>📷 4 Foto</div>

          <p style={styles.largeText}>
            Momen Upacara Peringatan Hari Lahir Pancasila ke-80, Prabowo-Gibran
            Bertemu Megawati
          </p>
        </div>

        <div style={styles.smallColumn}>
          <div style={styles.smallCard}>
            <img src={photoSmall1} style={styles.smallImage} />
            <div style={styles.badge}>📷 4 Foto</div>

            <p style={styles.smallText}>
              Kemensos Salurkan Bantuan ke Korban Banjir di Demak
            </p>
          </div>

          <div style={styles.smallCard}>
            <img src={photoSmall2} style={styles.smallImage} />
            <div style={styles.badge}>📷 4 Foto</div>

            <p style={styles.smallText}>
              Tampil Mewah dan Memukau, Raye Jadi Penutup
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
export default PhotoChoiceSection;
