import infographic from "../../assets/DetailPage/iklan7.png";

function ArticleFooter() {
  const checkIcon = "https://cdn-icons-png.flaticon.com/512/190/190411.png";

  const editors = [
    {
      name: "Muhammad Raditya",
      role: "Reporter",
      img: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "Elsya Siregar",
      role: "Editor",
      img: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      name: "Muhibbin Nasuha",
      role: "Reporter",
      img: "https://randomuser.me/api/portraits/men/54.jpg",
    },
    {
      name: "Sherly Citra",
      role: "Editor",
      img: "https://randomuser.me/api/portraits/women/68.jpg",
    },
    {
      name: "Kayla Manuhutu",
      role: "Editor",
      img: "https://randomuser.me/api/portraits/women/25.jpg",
    },
  ];

  const tags = [
    { name: "Raja Ampat", verified: true },
    { name: "Haji", verified: true },
    { name: "Haji 2025", verified: true },
    { name: "Indonesia vs China", verified: false },
    { name: "Idul Adha 2025", verified: false },
    { name: "Indonesia Open", verified: false },
    { name: "Tan Joe Hok", verified: false },
  ];

  const styles = {
    container: {
      marginTop: "40px",
    },

    image: {
      width: "100%",
      borderRadius: "10px",
      marginBottom: "8px",
    },

    caption: {
      fontSize: "12px",
      color: "#777",
      marginBottom: "20px",
    },

    nextBox: {
      border: "2px solid #7c3aed",
      borderRadius: "10px",
      padding: "16px",
      marginBottom: "20px",
    },

    nextTitle: {
      fontSize: "13px",
      color: "#666",
    },

    nextLink: {
      color: "#7c3aed",
      fontWeight: "600",
      marginTop: "4px",
    },

    shareRow: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      marginBottom: "25px",
    },

    shareIcon: {
      width: "34px",
      height: "34px",
      borderRadius: "50%",
      background: "#f3f4f6",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
    },

    shareImg: {
      width: "18px",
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

    editorialBox: {
      background: "#f5f5f5",
      borderRadius: "10px",
      padding: "20px",
      marginBottom: "20px",
    },

    editorialTitle: {
      fontWeight: "700",
      marginBottom: "14px",
    },

    editors: {
      display: "flex",
      flexWrap: "wrap",
      gap: "20px",
    },

    editor: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
    },

    editorImg: {
      width: "36px",
      height: "36px",
      borderRadius: "50%",
    },

    editorName: {
      fontSize: "13px",
      fontWeight: "600",
    },

    editorRole: {
      fontSize: "12px",
      color: "#777",
    },

    tags: {
      display: "flex",
      flexWrap: "wrap",
      gap: "8px",
    },

    tag: {
      background: "#f3f4f6",
      padding: "6px 10px",
      borderRadius: "20px",
      fontSize: "12px",
      display: "flex",
      alignItems: "center",
      gap: "4px",
    },

    checkIcon: {
      width: "12px",
      height: "12px",
    },
  };

  return (
    <div style={styles.container}>
      <img src={infographic} alt="infografis" style={styles.image} />

      <p style={styles.caption}>
        Ilustrasi harga minyak dunia hari ini (Foto By AI)
      </p>

      <div style={styles.nextBox}>
        <p style={styles.nextTitle}>Halaman berikutnya</p>
        <p style={styles.nextLink}>
          Menurut laporan dari Deadline Hollywood pada Rabu (16/4/2025)...
        </p>
      </div>

      <div style={styles.shareRow}>
        <span>Bagikan</span>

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

      <div style={styles.editorialBox}>
        <p style={styles.editorialTitle}>Tim Redaksi</p>

        <div style={styles.editors}>
          {editors.map((editor, index) => (
            <div key={index} style={styles.editor}>
              <img src={editor.img} style={styles.editorImg} />

              <div>
                <div style={styles.editorName}>{editor.name}</div>
                <div style={styles.editorRole}>{editor.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={styles.tags}>
        {tags.map((tag, index) => (
          <span key={index} style={styles.tag}>
            {tag.name}

            {tag.verified && <img src={checkIcon} style={styles.checkIcon} />}
          </span>
        ))}
      </div>
    </div>
  );
}

export default ArticleFooter;
