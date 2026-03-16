import newsImg from "../assets/img/iklan10.png";
import politikImg from "../assets/img/iklan11.png";
import ekonomiImg from "../assets/img/iklan12.png";

function CategoryNewsSection() {
  const categories = [
    {
      title: "News",
      image: newsImg,
    },
    {
      title: "Politik",
      image: politikImg,
    },
    {
      title: "Ekonomi",
      image: ekonomiImg,
    },
  ];

  const styles = {
    container: {
      maxWidth: "980px",
      margin: "-60px auto",
    },

    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(3,1fr)",
      gap: "24px",
    },

    card: {
      display: "flex",
      flexDirection: "column",
    },

    header: {
      display: "flex",
      alignItems: "center",
      gap: "4px",
      marginBottom: "12px",
    },

    bar: {
      width: "4px",
      height: "20px",
      background: "#7c3aed",
    },

    title: {
      fontWeight: "700",
      fontSize: "20px",
    },

    image: {
      width: "100%",
      borderRadius: "10px",
      marginBottom: "10px",
    },

    headline: {
      fontWeight: "700",
      fontSize: "18px",
      marginBottom: "10px",
      textAlign: "left",
    },

    newsItem: {
      borderTop: "1px solid #eee",
      padding: "8px 0",
      textAlign: "left",
    },

    time: {
      fontSize: "12px",
      color: "#777",
    },

    text: {
      fontSize: "18px",
      fontWeight: "700",
      textAlign: "left",
    },

    more: {
      marginTop: "8px",
      color: "#7c3aed",
      fontSize: "13px",
      cursor: "pointer",
      textAlign: "left",
      borderTop: "1px solid #eee",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.grid}>
        {categories.map((cat, index) => (
          <div key={index} style={styles.card}>
            <div style={styles.header}>
              <div style={styles.bar}></div>
              <h3 style={styles.title}>{cat.title}</h3>
            </div>

            <img src={cat.image} style={styles.image} />

            <p style={styles.headline}>
              Pemerintah Siapkan Super Grid Listrik Nasional, Hubungan EBT A..
            </p>

            <div style={styles.newsItem}>
              <p style={styles.time}>5 menit lalu</p>
              <p style={styles.text}>
                Prediksi Harga Emas 2 Juni 2025, Siap-Siap Melesat
              </p>
            </div>

            <div style={styles.newsItem}>
              <p style={styles.time}>5 menit lalu</p>
              <p style={styles.text}>
                Momen Tak Terlihat dari Sidang Paripurna
              </p>
            </div>

            <div style={styles.newsItem}>
              <p style={styles.time}>5 menit lalu</p>
              <p style={styles.text}>
                Kemensos Salurkan Bantuan ke Korban Banjir
              </p>
            </div>

            <p style={styles.more}>Selengkapnya News ›</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CategoryNewsSection;
