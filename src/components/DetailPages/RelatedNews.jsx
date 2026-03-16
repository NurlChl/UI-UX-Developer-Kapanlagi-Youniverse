import image1 from "../../assets/DetailPage/berita1.svg";
import image2 from "../../assets/DetailPage/berita2.svg";
import image3 from "../../assets/DetailPage/berita3.svg";

function RelatedNews() {
  const news = [
    {
      title:
        "Menyelami Dunia Sinema: Perjalanan Film yang Mengubah Perspektif tentang Kehidupan",
      image: image1,
      category: "Celebrity",
      time: "5 jam yang lalu",
    },
    {
      title: "Film dan Realita: Menggugah Kesadaran Melalui Layar Perak",
      image: image2,
      category: "Celebrity",
      time: "5 jam yang lalu",
    },
    {
      title: "Karya Sinematik: Menggali Makna di Balik Setiap Frame",
      image: image3,
      category: "Celebrity",
      time: "5 jam yang lalu",
    },
    {
      title:
        "Menyelami Dunia Sinema: Perjalanan Film yang Mengubah Perspektif tentang Kehidupan",
      image: image1,
      category: "Celebrity",
      time: "5 jam yang lalu",
    },
    {
      title: "Film dan Realita: Menggugah Kesadaran Melalui Layar Perak",
      image: image2,
      category: "Celebrity",
      time: "5 jam yang lalu",
    },
    {
      title: "Karya Sinematik: Menggali Makna di Balik Setiap Frame",
      image: image3,
      category: "Celebrity",
      time: "5 jam yang lalu",
    },
  ];

  const styles = {
    container: {
      maxWidth: "1000px",
      margin: "40px auto",
    },

    titleRow: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      marginBottom: "20px",
    },

    titleBar: {
      width: "4px",
      height: "18px",
      background: "#7c3aed",
    },

    title: {
      fontSize: "20px",
      fontWeight: "700",
    },

    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: "20px",
    },

    card: {
      cursor: "pointer",
    },

    image: {
      width: "100%",
      borderRadius: "10px",
      marginBottom: "8px",
    },

    headline: {
      fontSize: "15px",
      fontWeight: "600",
      lineHeight: "1.4",
      marginBottom: "6px",
    },

    meta: {
      fontSize: "13px",
      color: "#777",
    },

    category: {
      color: "#7c3aed",
      fontWeight: "600",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.titleRow}>
        <div style={styles.titleBar}></div>
        <div style={styles.title}>Berita Terkait</div>
      </div>

      <div style={styles.grid}>
        {news.map((item, index) => (
          <div key={index} style={styles.card}>
            <img src={item.image} alt="news" style={styles.image} />

            <div style={styles.headline}>{item.title}</div>

            <div style={styles.meta}>
              <span style={styles.category}>{item.category}</span> - {item.time}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RelatedNews;
