function PopularNews() {
  const news = [
    "DPR Pertanyakan Kesiapan Anggaran Terkait Putusan MK Gratiskan SD-SMP",
    "Gelombang Tinggi Pesisir Selatan Banten Capai 4 Meter, BMKG Minta Warga Waspada",
    "Prediksi Harga Emas 2 Juni 2025, Siap-Siap Melesat",
    "DPR Pertanyakan Kesiapan Anggaran Terkait Putusan MK Gratiskan SD-SMP",
    "Wakil Ketua MPR Tegaskan Perusahaan Tambang yang Rusak Kawasan Wisata Harus Bertanggung Jawab",
    "DPR Pertanyakan Kesiapan Anggaran Terkait Putusan MK Gratiskan SD-SMP",
    "Gelombang Tinggi Pesisir Selatan Banten Capai 4 Meter, BMKG Minta Warga Waspada",
    "Prediksi Harga Emas 2 Juni 2025, Siap-Siap Melesat",
    "DPR Pertanyakan Kesiapan Anggaran Terkait Putusan MK Gratiskan SD-SMP",
    "Wakil Ketua MPR Tegaskan Perusahaan Tambang yang Rusak Kawasan Wisata Harus Bertanggung Jawab",
  ];

  const styles = {
    container: {
      marginTop: "20px",
    },

    titleRow: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      marginBottom: "15px",
    },

    titleBar: {
      width: "4px",
      height: "18px",
      background: "#7c3aed",
    },

    title: {
      fontWeight: "700",
      fontSize: "18px",
    },

    item: {
      display: "flex",
      gap: "12px",
      marginBottom: "18px",
      alignItems: "flex-start",
    },

    number: {
      minWidth: "28px",
      height: "28px",
      borderRadius: "50%",
      border: "2px solid #7c3aed",
      color: "#7c3aed",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontWeight: "700",
      fontSize: "14px",
    },

    text: {
      fontSize: "14px",
      lineHeight: "1.4",
      color: "#222",
      fontWeight: "700",
    },

    time: {
      fontSize: "12px",
      color: "#777",
      marginTop: "4px",
    },

    more: {
      color: "#7c3aed",
      fontSize: "14px",
      cursor: "pointer",
      marginTop: "10px",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.titleRow}>
        <div style={styles.titleBar}></div>
        <p style={styles.title}>Terpopuler</p>
      </div>

      {news.map((item, index) => (
        <div key={index} style={styles.item}>
          <div style={styles.number}>{index + 1}</div>

          <div>
            <div style={styles.text}>{item}</div>

            <div style={styles.time}>5 menit lalu</div>
          </div>
        </div>
      ))}

      <p style={styles.more}>Selengkapnya →</p>
    </div>
  );
}

export default PopularNews;
