import video1 from "../assets/img/iklan1.png";
import video2 from "../assets/img/iklan3.png";
import video3 from "../assets/img/iklan3.png";
import video4 from "../assets/img/iklan4.png";

import promoBanner from "../assets/img/iklan5.png";

import small1 from "../assets/img/iklan6.png";
import small2 from "../assets/img/iklan7.png";
import slogan from "../assets/img/iklan9.png";

function VideoNewsGrid() {
  const videos = [
    {
      id: 1,
      title: "VIDEO ZENERATION: Bahan Dapur Bikin Bye Jerawat",
      image: video1,
    },
    {
      id: 2,
      title: "VIDEO : Inovasi 'Gila' Dari GITEX 2025",
      image: video2,
    },
    {
      id: 3,
      title: "VIDEO : Inovasi 'Gila' Dari GITEX 2025",
      image: video3,
    },
    {
      id: 4,
      title: "VIDEO JOURNAL: KKN di Desa Penari",
      image: video4,
    },
  ];

  const styles = {
    container: {
      maxWidth: "980px",
      margin: "40px auto",
    },

    videoGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(4,1fr)",
      gap: "16px",
      marginBottom: "28px",
    },

    videoCard: {
      cursor: "pointer",
    },

    videoImage: {
      width: "100%",
      borderRadius: "10px",
    },

    videoTitle: {
      fontSize: "14px",
      fontWeight: "700",
      marginTop: "6px",
      textAlign: "left",
    },

    meta: {
      fontSize: "12px",
      color: "#777",
      textAlign: "left",
      display: "flex",
    },

    promoSection: {
      display: "flex",
      height: "300px",
      gap: "10px",
      background: "#5c4cff",
      borderRadius: "12px",
      padding: "18px",
    },

    promoImage: {
      width: "55%",
      borderRadius: "10px",
      objectFit: "cover",
      display: "flex",
      marginLeft: "-18px",
    },

    promoRight: {
      flex: "1",
      display: "flex",
      flexDirection: "column",
      gap: "14px",
      padding: "20px",
      borderRadius: "14px",
      marginTop: "-30px",
    },

    newsWrapper: {
      background: "#fff",
      borderRadius: "12px",
      padding: "8px",
      display: "flex",
      flexDirection: "column",
      marginTop: "20px",
    },

    newsCard: {
      padding: "12px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
      gap: "20px",
    },

    divider: {
      height: "1px",
      background: "#eee",
      margin: "0 12px",
    },

    newsText: {
      fontSize: "16px",
      fontWeight: "700",
      textAlign: "left",
    },

    newsTime: {
      fontSize: "12px",
      color: "#777",
      textAlign: "left",
      marginBottom: "4px",
    },

    newsImage: {
      width: "100px",
      height: "100px",
      borderRadius: "8px",
      objectFit: "cover",
    },

    sloganImage: {
      width: "728px",
      borderRadius: "10px",
      objectFit: "cover",
      margin: "40px auto",
      display: "flex",
      alignItems: "center",
      marginBottom: "80px",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.videoGrid}>
        {videos.map((video) => (
          <div key={video.id} style={styles.videoCard}>
            <img src={video.image} style={styles.videoImage} />

            <p style={styles.videoTitle}>{video.title}</p>

            <span style={styles.meta}>Harga Emas • 1 jam lalu</span>
          </div>
        ))}
      </div>

      <div style={styles.promoSection}>
        <img src={promoBanner} style={styles.promoImage} />

        <div style={styles.promoRight}>
          <div style={styles.newsWrapper}>
            <div style={styles.newsCard}>
              <div>
                <p style={styles.newsTime}>60 menit yang lalu</p>

                <p style={styles.newsText}>
                  Wendi Cagur dan Istri Batal Naik Haji Tahun Ini: Sedih tapi
                  Allah Tahuyang Terbaik
                </p>
              </div>

              <img src={small1} style={styles.newsImage} />
            </div>

            <div style={styles.divider}></div>

            <div style={styles.newsCard}>
              <div>
                <p style={styles.newsTime}>60 menit yang lalu</p>

                <p style={styles.newsText}>
                  Wendi Cagur dan Istri Batal Naik Haji Tahun Ini: Sedih tapi
                  Allah Tahu yang Terbaik
                </p>
              </div>

              <img src={small2} style={styles.newsImage} />
            </div>
          </div>
        </div>
      </div>
      <img src={slogan} style={styles.sloganImage} />
    </div>
  );
}

export default VideoNewsGrid;
