import ads1 from "../../assets/DetailPage/iklan1.png";
import ads2 from "../../assets/DetailPage/iklan2.png";
import newsImage from "../../assets/DetailPage/iklan3.png";
import newsImage2 from "../../assets/DetailPage/iklan4.png";
import PopularNews from "./PopularNews";
import LatestNews from "./LatestNews";
import ArticleContent from "./ArticleContent";
import ArticleFooter from "./ArticleFooter";
import ExtraContent from "./ExtraContent";
import RelatedNews from "./RelatedNews";

function DetailPage() {
  const styles = {
    container: {
      maxWidth: "1000px",
      margin: "-10px auto",
    },

    categoryRow: {
      display: "flex",
      alignItems: "center",
      gap: "15px",
      marginBottom: "10px",
    },

    categoryTitle: {
      fontSize: "40px",
      fontWeight: "700",
    },

    divider: {
      color: "#ccc",
      fontSize: "28px",
    },

    categoryMenu: {
      display: "flex",
      gap: "18px",
      fontSize: "14px",
      color: "#555",
    },

    headline: {
      background: "#f3f4f6",
      padding: "12px 16px",
      borderRadius: "8px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: "20px",
    },

    headlineLabel: {
      color: "#7c3aed",
      fontWeight: "700",
      marginRight: "10px",
    },

    more: {
      border: "none",
      background: "transparent",
      color: "#7c3aed",
      cursor: "pointer",
      fontWeight: "600",
    },

    breadcrumb: {
      color: "#777",
      fontSize: "14px",
      marginBottom: "20px",
    },

    layout: {
      display: "flex",
      gap: "30px",
    },

    article: {
      flex: "2",
    },

    sidebar: {
      flex: "1",
      display: "flex",
      flexDirection: "column",
      gap: "20px",
    },

    ads: {
      width: "100%",
      borderRadius: "8px",
    },

    opinionBox: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      padding: "12px",
      border: "1px solid #eee",
      borderRadius: "8px",
      marginBottom: "20px",
    },

    opinionImg: {
      width: "36px",
      height: "36px",
      borderRadius: "50%",
    },

    opinionText: {
      fontSize: "14px",
    },

    opinionSub: {
      fontSize: "12px",
      color: "#777",
    },

    title: {
      fontSize: "36px",
      fontWeight: "700",
      lineHeight: "1.3",
      marginBottom: "15px",
    },

    description: {
      fontSize: "16px",
      color: "#555",
      marginBottom: "20px",
    },

    authorRow: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: "20px",
    },

    authorLeft: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
    },

    authorImage: {
      width: "40px",
      height: "40px",
      borderRadius: "50%",
    },

    authorText: {
      fontSize: "14px",
      fontWeight: "500",
    },

    authorTime: {
      fontSize: "12px",
      color: "#777",
    },

    shareRow: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
    },

    shareIcon: {
      width: "36px",
      height: "36px",
      borderRadius: "50%",
      background: "#f3f4f6",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
    },

    shareImg: {
      width: "18px",
      height: "18px",
    },

    copyButton: {
      display: "flex",
      alignItems: "center",
      gap: "6px",
      padding: "6px 12px",
      borderRadius: "20px",
      border: "1px solid #ddd",
      background: "#fff",
      cursor: "pointer",
      fontSize: "13px",
    },

    image: {
      width: "100%",
      borderRadius: "10px",
    },

    caption: {
      fontSize: "13px",
      color: "#777",
      marginTop: "6px",
      marginBottom: "20px",
    },

    highlightBox: {
      background: "#f4f0fb",
      borderRadius: "10px",
      padding: "18px",
      marginBottom: "25px",
    },

    highlightTitle: {
      color: "#6d28d9",
      fontWeight: "700",
      marginBottom: "10px",
    },

    list: {
      paddingLeft: "18px",
      fontSize: "14px",
      lineHeight: "1.6",
    },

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
  };

  return (
    <div style={styles.container}>
      <div style={styles.categoryRow}>
        <h1 style={styles.categoryTitle}>Bisnis</h1>
        <span style={styles.divider}>|</span>
        <div style={styles.categoryMenu}>
          <span>Ekonomi</span>
          <span>Bank</span>
          <span>Saham</span>
          <span>Energi & Tambang</span>
          <span>Konsultasi Pajak</span>
          <span>CPNS</span>
          <span>Info Kementan</span>
        </div>
      </div>

      <div style={styles.headline}>
        <div>
          <span style={styles.headlineLabel}>HEADLINE HARI INI :</span>
          Gelombang Baru COVID-19 di Indonesia, Bagaimana Langkah Penanganannya?
        </div>
        <button style={styles.more}>Selengkapnya →</button>
      </div>

      <p style={styles.breadcrumb}>Home › Bisnis › Ekonomi</p>

      <div style={styles.layout}>
        <div style={styles.article}>
          <div style={styles.opinionBox}>
            <img
              src="https://i.pravatar.cc/40?img=12"
              alt="opinion"
              style={styles.opinionImg}
            />
            <div>
              <p style={styles.opinionText}>
                Berdasarkan opini dari <b>Rahardjo Suwitno</b>
              </p>
              <p style={styles.opinionSub}>
                Pengamat Kebijakan Publik & Guru Besar Universitas Trisakti
              </p>
            </div>
          </div>

          <h1 style={styles.title}>
            Film Jumbo Raup Pendapatan Rp 134 Miliar, Jadi Animasi Terlaris
            se-Asia Tenggara
          </h1>

          <p style={styles.description}>
            Berdasarkan laporan Deadline Hollywood, Rabu (16/4/2025), film Jumbo
            garapan Visinema Studios tersebut berhasil mengungguli film animasi
            asal Malaysia.
          </p>

          <div style={styles.authorRow}>
            <div style={styles.authorLeft}>
              <img
                src="https://i.pravatar.cc/40?img=5"
                alt="author"
                style={styles.authorImage}
              />
              <div>
                <p style={styles.authorText}>
                  Oleh <b>Natasha Khairunisa Amani</b>
                </p>
                <p style={styles.authorTime}>
                  Diperbarui 24 Mar 2025, 08:30 WIB
                </p>
              </div>
            </div>

            <div style={styles.shareRow}>
              <div style={styles.shareIcon}>
                <img
                  src="https://cdn-icons-png.flaticon.com/512/124/124010.png"
                  style={styles.shareImg}
                />
              </div>

              <div style={styles.shareIcon}>
                <img
                  src="https://cdn-icons-png.flaticon.com/512/733/733579.png"
                  style={styles.shareImg}
                />
              </div>

              <div style={styles.shareIcon}>
                <img
                  src="https://cdn-icons-png.flaticon.com/512/733/733585.png"
                  style={styles.shareImg}
                />
              </div>

              <button style={styles.copyButton}>
                <img
                  src="https://cdn-icons-png.flaticon.com/512/1621/1621635.png"
                  width="14"
                />
                Copy Link
              </button>
            </div>
          </div>

          <img src={newsImage} alt="news" style={styles.image} />

          <p style={styles.caption}>
            Film "Jumbo". Petualangan Sang Rakassa menjadi salah satu film
            terlaris di Indonesia. Dengan alur menarik dan efek visual menawan,
            film ini mengisahkan persahabatan Jumbo, rakassa baik hati, dan
            Budi, seorang anak kecil.
          </p>

          <div style={styles.highlightBox}>
            <p style={styles.highlightTitle}>Jadi Intinya</p>
            <ul style={styles.list}>
              <li>
                Salah satu langkah penting dalam mitigasi bencana akibat erupsi
                Gunung Lewotobi Laki-Laki adalah memperbarui Peta Kawasan Rawan
                Bencana (KRB).
              </li>
              <li>
                Penting dalam mitigasi bencana akibat erupsi Gunung Lewotobi
                Laki-Laki adalah memperbarui.
              </li>
              <li>
                Bencana akibat erupsi Gunung Lewotobi Laki-Laki adalah
                memperbarui Peta Kawasan Rawan Bencana (KRB).
              </li>
            </ul>
          </div>

          <p style={styles.paragraph}>
            <b>Liputan6.com, Jakarta</b> Film animasi asal Indonesia, Jumbo,
            mencetak prestasi membanggakan dengan meraup pendapatan lebih dari
            Rp134 miliar hanya dalam dua pekan penayangan. Angka fantastis Jumbo
            ini sekaligus menjadikan Jumbo sebagai film animasi terlaris se-Asia
            Tenggara sepanjang sejarah.
          </p>

          <p style={styles.paragraph}>
            Film Jumbo, karya Visinema Studios, baru saja mencetak prestasi luar
            biasa dengan mengalahkan Mechamato Movie, film animasi asal Malaysia
            yang sebelumnya memegang rekor pendapatan tertinggi di Asia
            Tenggara. Menurut laporan Deadline Hollywood pada Rabu (16/4/2025),
            Jumbo berhasil meraih pendapatan yang mengesankan.
          </p>

          <div style={styles.readBox}>
            <p style={styles.readTitle}>Baca Juga</p>
            <p style={styles.readLink}>
              Jangan Coba-coba, Peserta Tes SKD CPNS 2021 Langsung Gugur Jika
              Palsukan Hasil Test PCR
            </p>
          </div>

          <p style={styles.paragraph}>
            Berdasarkan laporan Deadline Hollywood, Rabu (16/4/2025), film
            garapan Visinema Studios tersebut berhasil mengungguli film animasi
            asal Malaysia, Mechamato Movie, yang sebelumnya memegang rekor
            pendapatan tertinggi di kawasan Asia Tenggara.
          </p>

          <h2 style={styles.subTitle}>
            Film Jumbo berhasil meraup miliaran rupiah
          </h2>

          <img src={newsImage2} alt="news2" style={styles.image} />

          <p style={styles.caption}>
            Film "Jumbo: Petualangan Sang Raksasa" menjadi salah satu film
            terlaris di Indonesia. Dengan alur menarik dan efek visual menawan,
            film ini mengisahkan persahabatan Jumbo, raksasa baik hati, dan
            Budi, seorang anak kecil, yang mengajarkan keberanian dan
            persahabatan.
          </p>

          <ArticleContent />
          <ArticleFooter />
          <ExtraContent />
          <RelatedNews />
        </div>

        <div style={styles.sidebar}>
          <img src={ads1} alt="ads" style={styles.ads} />
          <img src={ads2} alt="ads" style={styles.ads} />
          <PopularNews />
          <LatestNews />
        </div>
      </div>
    </div>
  );
}

export default DetailPage;
