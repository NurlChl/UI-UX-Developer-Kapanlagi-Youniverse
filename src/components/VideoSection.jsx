import { useRef } from "react"

import bannerImage from "../assets/img/thumbnail news.jpg"
import video1 from "../assets/img/video1.jpg"
import video2 from "../assets/img/video2.jpg"
import video3 from "../assets/img/video3.jpg"
import video4 from "../assets/img/vide04.jpg"
import video5 from "../assets/img/video5.jpg"
import video6 from "../assets/img/video6.jpg"
import video7 from "../assets/img/thumbnail news.jpg"
import video8 from "../assets/img/video1.jpg"


function VideoSection() {

  const scrollRef = useRef(null)

  const videos = [
    { id: 1, image: video1 },
    { id: 2, image: video2 },
    { id: 3, image: video3 },
    { id: 4, image: video4 },
    { id: 5, image: video5 },
    { id: 6, image: video6 },
    { id: 7, image: video7 },
    { id: 8, image: video8 },
  ]

  const scrollLeft = () => {
    scrollRef.current.scrollBy({
      left: -scrollRef.current.clientWidth,
      behavior: "smooth"
    })
  }

  const scrollRight = () => {
    scrollRef.current.scrollBy({
      left: scrollRef.current.clientWidth,
      behavior: "smooth"
    })
  }

  const styles = {

    container: {
        maxWidth: "980px",
        margin: "40px auto"
    },

    banner: {
        display: "flex",
        borderRadius: "12px",
        overflow: "hidden",
        marginBottom: "24px"
    },

    bannerImage: {
        width: "60%",
        objectFit: "cover"
    },

    bannerContent: {
        width: "40%",
        background: "#000",
        color: "#fff",
        padding: "24px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        gap: "12px"
    },

    bannerTitle: {
        fontSize: "24px",
        fontWeight: "700"
    },

    bannerText: {
        fontSize: "16px",
        fontWeight: "600",
        textAlign: "left"
    },

    button: {
        marginTop: "10px",
        padding: "8px 14px",
        border: "none",
        background: "#fff",
        cursor: "pointer",
        color: "#000",
        borderRadius: "6px"
    },

    videoWrapper: {
        position: "relative",
        display: "flex",
        alignItems: "center",
        overflow: "hidden"
    },

    arrowButton: {
        position: "absolute",
        top: "50%",
        transform: "translateY(-50%)",
        width: "34px",
        height: "34px",
        borderRadius: "6px",
        border: "1px solid #ddd",
        background: "#fff",
        color: "#333",
        cursor: "pointer",
        fontSize: "18px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 2
    },

    arrowLeft: {
        left: "-12px",
    },

    arrowRight: {
        right: "-12px"
    },

    videoList: {
        display: "flex",
        gap: "16px",
        overflow: "hidden",
        paddingLeft: "10px",
        paddingRight: "10px",
        scrollBehavior: "smooth"
    },

    videoCard: {
        minWidth: "180px",
        cursor: "pointer"
    },

    videoImage: {
        width: "100%",
        height: "340px",
        objectFit: "cover",
        borderRadius: "10px"
    }

  }

  return (
    <div style={styles.container}>

      <div style={styles.banner}>

        <img
          src={bannerImage}
          alt="Thumbnail"
          style={styles.bannerImage}
        />

        <div style={styles.bannerContent}>

          <h3 style={styles.bannerTitle}>
            ENAM+
          </h3>

          <p style={styles.bannerText}>
            Dedi Mulyadi Soroti Pembangunan Tempat Wisata di Lembang yang Picu Bencana
          </p>

          <button style={styles.button}>
            Tonton Selengkapnya
          </button>

        </div>

      </div>

      <div style={styles.videoWrapper}>

        <button
          onClick={scrollLeft}
          style={{ ...styles.arrowButton, ...styles.arrowLeft }}
        >
          ❮
        </button>

        <div ref={scrollRef} style={styles.videoList}>

          {videos.map((video) => (
            <div key={video.id} style={styles.videoCard}>

              <img
                src={video.image}
                alt="video"
                style={styles.videoImage}
              />

            </div>
          ))}

        </div>

        <button
          onClick={scrollRight}
          style={{ ...styles.arrowButton, ...styles.arrowRight }}
        >
          ❯
        </button>

      </div>

    </div>
  )
}

export default VideoSection