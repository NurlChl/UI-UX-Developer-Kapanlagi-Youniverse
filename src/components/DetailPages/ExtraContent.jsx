import specialImage from "../../assets/DetailPage/content.svg";
import videoThumbnail from "../../assets/DetailPage/content2.svg";

function ExtraContent() {
  const styles = {
    container: {
      maxWidth: "1000px",
      margin: "40px auto",
    },

    specialWrapper: {
      display: "flex",
      justifyContent: "center",
      marginBottom: "15px",
    },

    specialImage: {
      width: "100%",
      borderRadius: "12px",
    },

    specialLink: {
      textAlign: "center",
      color: "#7c3aed",
      fontSize: "14px",
      cursor: "pointer",
      marginBottom: "35px",
      textAlign: "right",
    },

    sectionTitle: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      fontWeight: "700",
      fontSize: "18px",
      marginBottom: "15px",
    },

    titleBar: {
      width: "4px",
      height: "18px",
      background: "#7c3aed",
    },

    videoCard: {
      position: "relative",
      borderRadius: "12px",
      overflow: "hidden",
    },

    videoImage: {
      width: "100%",
      display: "block",
    },

    playButton: {
      position: "absolute",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      width: "60px",
      height: "60px",
      background: "rgba(255,255,255,0.9)",
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "24px",
      cursor: "pointer",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.specialWrapper}>
        <img src={specialImage} style={styles.specialImage} />
      </div>

      <div style={styles.specialLink}>Baca Special Content Lainnya →</div>

      <div style={styles.sectionTitle}>
        <div style={styles.titleBar}></div>
        Video Pilihan Hari Ini
      </div>

      <div style={styles.videoCard}>
        <img src={videoThumbnail} style={styles.videoImage} />

        <div style={styles.playButton}>▶</div>
      </div>
    </div>
  );
}

export default ExtraContent;
