import video1 from "../assets/img/iklan1.png";
import video2 from "../assets/img/iklan3.png";
import video3 from "../assets/img/iklan3.png";
import video4 from "../assets/img/iklan4.png";

import promoBanner from "../assets/img/iklan5.png";

import small1 from "../assets/img/iklan6.png";
import small2 from "../assets/img/iklan7.png";
import slogan from "../assets/img/iklan9.png";

function VideoGrid2() {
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
      margin: "5px auto",
      borderTop: "1px solid #eee",
      paddingTop: "40px",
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
    </div>
  );
}

export default VideoGrid2;
