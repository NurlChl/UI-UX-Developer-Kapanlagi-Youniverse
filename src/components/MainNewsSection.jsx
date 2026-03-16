import heroImage from "../assets/img/image.svg"

function MainNewsSection() {

  const popularNews = [
    {
      id: 1,
      title: "DPR Pertanyakan Kesiapan Anggaran Terkait Putusan MK Gratiskan SD-SMP",
      time: "5 menit lalu"
    },
    {
      id: 2,
      title: "Gelombang Tinggi Pesisir Selatan Banten Capai 4 Meter, BMKG Minta Warga...",
      time: "5 menit lalu"
    },
    {
      id: 3,
      title: "Prediksi Harga Emas 2 Juni 2025, Siap-Siap Melesat",
      time: "5 menit lalu"
    },
    {
      id: 4,
      title: "DPR Pertanyakan Kesiapan Anggaran Terkait Putusan MK Gratiskan SD-SMP",
      time: "5 menit lalu"
    },
    {
      id: 5,
      title: "Wakil Ketua MPR Tegaskan Perusahaan Tambang yang Rusak Kawasan Wisata",
      time: "5 menit lalu"
    }
  ]

  const styles = {

    container: {
      maxWidth: "980px",
      margin: "24px auto",
      display: "flex",
      gap: "32px",
      alignItems: "flex-start",
    },

    leftSection: {
      flex: 2.2
    },

    rightSection: {
      flex: 1,
      marginTop: "-20px"
    },

    image: {
      width: "100%",
      borderRadius: "10px"
    },

    time: {
      fontSize: "12px",
      color: "#777",
      marginTop: "6px",
      marginLeft: "3px",
      textAlign: "left"
    },

    title: {
      fontSize: "26px",
      lineHeight: "1.35",
      marginTop: "8px",
      marginBottom: "12px",
      textAlign: "left",
      fontWeight: "700"
    },

    smallNews: {
      display: "flex",
      gap: "20px",
      borderTop: "1px solid #eee",
      paddingTop: "12px"
    },

    smallItem: {
      flex: 1,
      fontSize: "13px",
      textAlign: "left",
    },

    smallTitle: {
      fontWeight: "700",
      margin: "4px 0 0 0"
    },

    popularHeader: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      marginBottom: "18px",
    },

    titleBar: {
      width: "4px",
      height: "18px",
      backgroundColor: "#7c3aed",
      borderRadius: "2px"
    },

    popularTitle: {
      fontSize: "18px",
      fontWeight: "700"
    },

    popularItem: {
      display: "flex",
      gap: "12px",
      marginBottom: "20px",
      alignItems: "flex-start"
    },

    popularContent: {
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
    },

    number: {
      minWidth: "32px",
      height: "32px",
      border: "2px solid #7c3aed",
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#7c3aed",
      fontWeight: "700",
      fontSize: "14px"
    },

    newsTitle: {
      fontSize: "14px",
      margin: "0",
      textAlign: "left",
      fontWeight: "700"
    },

    newsTime: {
      fontSize: "12px",
      color: "#888"
    }

  }

  return (
    <div style={styles.container}>

      <div style={styles.leftSection}>

        <img
          src={heroImage}
          alt="news"
          style={styles.image}
        />

        <p style={styles.time}>5 menit lalu</p>

        <h2 style={styles.title}>
          7 Monumen Megah Dunia yang Ternyata Punya Makna Mengejutkan
        </h2>

        <div style={styles.smallNews}>

          <div style={styles.smallItem}>
            <span style={styles.time}>5 menit lalu</span>
            <p style={styles.smallTitle}>Bahlil Temui Prabowo Lapor Antisipasi Penutupan Selat Hormuz</p>
          </div>

          <div style={styles.smallItem}>
            <span style={styles.time}>5 menit lalu</span>
            <p style={styles.smallTitle}>Eropa Kena Batunya, Harga Gas Melonjak Tajam Usai Iran Meny...</p>
          </div>

          <div style={styles.smallItem}>
            <span style={styles.time}>5 menit lalu</span>
            <p style={styles.smallTitle}>Harga Emas UBS dan Galeri24 Selasa 3 Maret 2026 Tembus Rp3,1 Juta</p>
          </div>

        </div>

      </div>

      <div style={styles.rightSection}>

        <div style={styles.popularHeader}>
          <div style={styles.titleBar}></div>
          <h3 style={styles.popularTitle}>Terpopuler</h3>
        </div>

        {popularNews.map((news) => (
          <div key={news.id} style={styles.popularItem}>

            <div style={styles.number}>
              {news.id}
            </div>

            <div style={styles.popularContent}>
              <p style={styles.newsTitle}>
                {news.title}
              </p>

              <span style={styles.newsTime}>
                {news.time}
              </span>
            </div>

          </div>
        ))}

      </div>

    </div>
  )
}

export default MainNewsSection