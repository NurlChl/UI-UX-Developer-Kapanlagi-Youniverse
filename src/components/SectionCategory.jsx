import artisImg from "../assets/img/section1.png";
import trendingImg from "../assets/img/section2.png";
import gayaImg from "../assets/img/section3.png";

function SectionCategory() {
  const categories = [
    {
      title: "Artis",
      image: artisImg,
      headline:
        "Pemerintah Siapkan Super Grid Listrik Nasional, Hubungkan EBT ASEAN",
      items: [
        "Prediksi Harga Emas 2 Juni 2025, Siap-Siap Melesat",
        "Momen Tak Terlihat dari Sidang Paripurna: Ekspresi, Gestur, dan Drama",
        "Kemensos Salurkan Bantuan ke Korban Banjir di Demak, Ini Rinciannya",
        "Momen Tak Terlihat dari Sidang Paripurna: Ekspresi, Gestur, dan Drama",
      ],
      more: "Selengkapnya News ›",
    },

    {
      title: "Trending",
      image: trendingImg,
      headline:
        "Pemerintah Siapkan Super Grid Listrik Nasional, Hubungkan EBT ASEAN",
      items: [
        "Prediksi Harga Emas 2 Juni 2025, Siap-Siap Melesat",
        "Momen Tak Terlihat dari Sidang Paripurna: Ekspresi, Gestur, dan Drama",
        "Kemensos Salurkan Bantuan ke Korban Banjir di Demak, Ini Rinciannya",
        "Momen Tak Terlihat dari Sidang Paripurna: Ekspresi, Gestur, dan Drama",
      ],
      more: "Selengkapnya News ›",
    },

    {
      title: "Gaya",
      image: gayaImg,
      headline:
        "Pemerintah Siapkan Super Grid Listrik Nasional, Hubungkan EBT ASEAN",
      items: [
        "Prediksi Harga Emas 2 Juni 2025, Siap-Siap Melesat",
        "Momen Tak Terlihat dari Sidang Paripurna: Ekspresi, Gestur, dan Drama",
        "Kemensos Salurkan Bantuan ke Korban Banjir di Demak, Ini Rinciannya",
        "Momen Tak Terlihat dari Sidang Paripurna: Ekspresi, Gestur, dan Drama",
      ],
      more: "Selengkapnya News ›",
    },
  ];

  const styles = {
    container: {
      maxWidth: "980px",
      margin: "-90px auto",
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
      marginBottom: "100px",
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

            <p style={styles.headline}>{cat.headline}</p>

            {cat.items.map((item, i) => (
              <div key={i} style={styles.newsItem}>
                <p style={styles.time}>5 menit lalu</p>
                <p style={styles.text}>{item}</p>
              </div>
            ))}

            <p style={styles.more}>{cat.more}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SectionCategory;
