import image2 from "../../assets/DetailPage/iklan5.png";

function ArticleContent() {
  const styles = {
    paragraph: {
      fontSize: "15px",
      lineHeight: "1.7",
      marginBottom: "18px",
      color: "#333",
    },

    readBox: {
      background: "#f4f0fb",
      borderRadius: "10px",
      padding: "14px",
      marginBottom: "25px",
    },

    readTitle: {
      fontWeight: "700",
      marginBottom: "6px",
    },

    readLink: {
      color: "#7c3aed",
      fontSize: "14px",
      cursor: "pointer",
    },

    subTitle: {
      fontSize: "26px",
      fontWeight: "700",
      margin: "25px 0 15px 0",
    },

    image: {
      width: "100%",
      borderRadius: "10px",
      marginBottom: "10px",
    },

    caption: {
      fontSize: "12px",
      color: "#777",
      marginBottom: "20px",
    },
  };

  return (
    <div>
      <p style={styles.paragraph}>
        Film Jumbo, yang diproduksi oleh Visinema Studios, berhasil mengungguli
        Mechamato Movie, film animasi dari Malaysia yang sebelumnya menjadi raja
        box office di Asia Tenggara. Laporan dari Deadline Hollywood pada Rabu
        (16/4/2025) mengungkapkan bahwa Jumbo telah mencetak rekor baru.
      </p>

      <p style={styles.paragraph}>
        Menurut laporan dari Deadline Hollywood pada Rabu (16/4/2025), film
        animasi Jumbo yang diproduksi oleh Visinema Studios telah berhasil
        mengalahkan Mechamato Movie, film asal Malaysia yang sebelumnya memegang
        rekor pendapatan tertinggi di kawasan Asia Tenggara.
      </p>

      <p style={styles.paragraph}>
        Berdasarkan laporan Deadline Hollywood pada Rabu (16/4/2025), film Jumbo
        dari Visinema Studios telah berhasil mengungguli Mechamato Movie, film
        animasi asal Malaysia yang sebelumnya memegang rekor pendapatan
        tertinggi di Asia Tenggara.
      </p>

      <div style={styles.readBox}>
        <p style={styles.readTitle}>Baca Juga</p>

        <p style={styles.readLink}>
          Jangan Coba-coba, Peserta Tes SKD CPNS 2021 Langsung Gugur Jika
          Palsukan Hasil Test PCR
        </p>
      </div>

      <h2 style={styles.subTitle}>
        Film animasi Jumbo sukses meraih miliaran rupiah.
      </h2>

      <img src={image2} alt="news" style={styles.image} />

      <p style={styles.caption}>
        Film "Jumbo: Petualangan Sang Rakassa" menjadi salah satu film terlaris
        di Indonesia. Dengan alur menarik dan efek visual menawan, film ini
        mengisahkan persahabatan Jumbo, rakassa baik hati, dan Budi, seorang
        anak kecil yang mengajarkan keberanian dan persahabatan.
      </p>

      <p style={styles.paragraph}>
        Film animasi Jumbo dari Visinema Studios berhasil mengalahkan Mechamato
        Movie, film asal Malaysia yang sebelumnya menjadi yang teratas di box
        office Asia Tenggara. Menurut Deadline Hollywood pada Rabu (16/4/2025),
        Jumbo mencetak rekor baru.
      </p>

      <p style={styles.paragraph}>
        Deadline Hollywood melaporkan pada Rabu (16/4/2025) bahwa film animasi
        Jumbo dari Visinema Studios telah mengalahkan Mechamato Movie, film asal
        Malaysia yang sebelumnya memegang rekor pendapatan tertinggi di Asia
        Tenggara.
      </p>

      <p style={styles.paragraph}>
        Menurut Deadline Hollywood pada Rabu (16/4/2025), film Jumbo dari
        Visinema Studios telah mengungguli Mechamato Movie, film animasi asal
        Malaysia yang sebelumnya memegang rekor pendapatan tertinggi di Asia
        Tenggara.
      </p>
    </div>
  );
}

export default ArticleContent;
