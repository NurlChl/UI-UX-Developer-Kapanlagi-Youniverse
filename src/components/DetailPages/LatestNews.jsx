import image1 from "../../assets/DetailPage/iklan6.png";

function LatestNews() {
  const news = [
    {
      title:
        "Pemerintah Siapkan Super Grid Listrik Nasional, Hubungkan EBT Asia Tenggara",
      image: image1,
    },
    {
      title: "Prediksi Harga Emas 2 Juni 2025, Siap-Siap Melesat",
    },
    {
      title:
        "Momen Tak Terlihat dari Sidang Paripurna: Ekspresi, Gestur, dan Drama Politik",
    },
    {
      title:
        "Kemensos Salurkan Bantuan ke Korban Banjir di Demak, Ini Rinciannya",
    },
    {
      title:
        "Momen Tak Terlihat dari Sidang Paripurna: Ekspresi, Gestur, dan Drama Politik",
    },
    {
      title:
        "Momen Tak Terlihat dari Sidang Paripurna: Ekspresi, Gestur, dan Drama Politik",
    },
    {
      title:
        "Momen Tak Terlihat dari Sidang Paripurna: Ekspresi, Gestur, dan Drama Politik",
    },
    {
      title:
        "Momen Tak Terlihat dari Sidang Paripurna: Ekspresi, Gestur, dan Drama Politik",
    },
    {
      title:
        "Momen Tak Terlihat dari Sidang Paripurna: Ekspresi, Gestur, dan Drama Politik",
    },
    {
      title:
        "Momen Tak Terlihat dari Sidang Paripurna: Ekspresi, Gestur, dan Drama Politik",
    },
  ];

  const styles = {
    container: {
      marginTop: "30px",
    },

    titleRow: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      marginBottom: "15px",
    },

    bar: {
      width: "4px",
      height: "18px",
      background: "#7c3aed",
    },

    title: {
      fontWeight: "700",
      fontSize: "18px",
    },

    mainImage: {
      width: "100%",
      borderRadius: "10px",
      marginBottom: "10px",
    },

    mainTitle: {
      fontSize: "14px",
      fontWeight: "600",
      lineHeight: "1.4",
      marginBottom: "12px",
    },

    item: {
      padding: "10px 0",
      borderTop: "1px solid #eee",
    },

    text: {
      fontSize: "14px",
      lineHeight: "1.4",
      fontWeight: "700",
    },

    time: {
      fontSize: "12px",
      color: "#777",
      marginTop: "4px",
    },

    more: {
      marginTop: "12px",
      color: "#7c3aed",
      fontSize: "14px",
      cursor: "pointer",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.titleRow}>
        <div style={styles.bar}></div>
        <p style={styles.title}>Berita Terkini</p>
      </div>

      <img src={news[0].image} alt="news" style={styles.mainImage} />

      <p style={styles.mainTitle}>{news[0].title}</p>

      {news.slice(1).map((item, index) => (
        <div key={index} style={styles.item}>
          <div style={styles.text}>{item.title}</div>

          <div style={styles.time}>5 menit lalu</div>
        </div>
      ))}

      <p style={styles.more}>Selengkapnya Bisnis →</p>
    </div>
  );
}

export default LatestNews;
