import goldImage from "../assets/img/iklan8.jpg";
import gold1 from "../assets/img/image2.png";
import gold2 from "../assets/img/image3.png";
import gold3 from "../assets/img/image4.png";

function GoldNewsSection() {
  const sideNews = [
    {
      id: 1,
      title:
        "Hal-hal yang Diperbolehkan dan Dilarang Saat Mengunjungi Candi Borobudur, Apa Saja?",
      image: gold1,
    },
    {
      id: 2,
      title:
        "Apa itu Kemarau Basah? Anomali Cuaca yang Diprediksi BMKG Terjadi hingga Agustus 2025",
      image: gold2,
    },
    {
      id: 3,
      title:
        "Jangan Gampang Percaya Penjualan Hewan Kurban Online, Kenali Ciri Penipuan",
      image: gold3,
    },
  ];

  const styles = {
    container: {
      maxWidth: "980px",
      margin: "40px auto",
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
      gap: "10px",
    },

    titleBar: {
      width: "4px",
      height: "18px",
      backgroundColor: "#7c3aed",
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

    content: {
      display: "flex",
      gap: "0px",
    },

    leftNews: {
      flex: "2",
      display: "flex",
      justifyContent: "flex-start",
    },

    mainWrapper: {
      width: "80%",
    },

    mainImage: {
      width: "100%",
      borderRadius: "10px",
      display: "block",
    },

    time: {
      fontSize: "12px",
      color: "#777",
      marginTop: "6px",
      textAlign: "left",
    },

    mainTitle: {
      fontSize: "20px",
      fontWeight: "720",
      marginTop: "6px",
      textAlign: "left",
    },

    description: {
      fontSize: "14px",
      color: "#666",
      marginTop: "3px",
      textAlign: "left",
    },

    rightNews: {
      flex: "1.2",
      display: "flex",
      flexDirection: "column",
      gap: "18px",
      marginLeft: "-100px",
    },

    sideItem: {
      display: "flex",
      gap: "12px",
      alignItems: "center",
    },

    sideImage: {
      width: "110px",
      display: "flex",
      height: "110px",
      objectFit: "cover",
      borderRadius: "8px",
    },

    sideContent: {
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      marginTop: "-10px",
    },

    sideTitle: {
      fontSize: "16px",
      fontWeight: "700",
      marginTop: "4px",
      lineHeight: "1.4",
      textAlign: "left",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.titleWrapper}>
          <div style={styles.titleBar}></div>
          <h2 style={styles.title}>Harga Emas Hari Ini</h2>
        </div>

        <span style={styles.more}>Selengkapnya ›</span>
      </div>

      <div style={styles.content}>
        <div style={styles.leftNews}>
          <div style={styles.mainWrapper}>
            <img src={goldImage} alt="gold news" style={styles.mainImage} />

            <p style={styles.time}>5 menit lalu</p>

            <h3 style={styles.mainTitle}>
              Kemenkes Imbau Masyarakat Waspada Lonjakan Kasus COVID-19, Simak
              Langkah Antisipasi dan Pencegahannya
            </h3>

            <p style={styles.description}>
              Kemenkes mengimbau masyarakat waspada terhadap COVID-19. Selain
              imbauan Kemenkes, ketahui langkah antisipasi spesifik untuk
              melindungi diri dari penularan.
            </p>
          </div>
        </div>

        <div style={styles.rightNews}>
          {sideNews.map((news) => (
            <div key={news.id} style={styles.sideItem}>
              <img src={news.image} alt="news" style={styles.sideImage} />

              <div style={styles.sideContent}>
                <p style={styles.time}>5 menit lalu</p>
                <p style={styles.sideTitle}>{news.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default GoldNewsSection;
