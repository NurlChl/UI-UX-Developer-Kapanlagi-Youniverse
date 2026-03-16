import sparklesIcon from "../assets/gem.svg";
import searchIcon from "../assets/mdi-light_menu.svg";
import Logo from "../assets/Logo Merdeka.svg";
import Login from "../assets/circle-user-round.svg";
import Moon from "../assets/moon.svg";
import Bell from "../assets/bell.svg";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.navbar}>
      <div style={styles.container}>
        <Link to="/" style={styles.logo}>
          <img src={Logo} alt="Logo" style={styles.logoImage} />
        </Link>

        <div style={styles.searchBox}>
          <img src={sparklesIcon} alt="icon" style={styles.icon} />
          <input
            type="text"
            placeholder="Program Makan Gizi Gratis"
            style={styles.input}
          />

          <button style={styles.button}>
            <img src={searchIcon} alt="Search" style={styles.buttonIcon} />
            Cari
          </button>
        </div>

        <div style={styles.menu}>
          <img src={Moon} alt="Dark Mode" style={styles.icon} />
          <img src={Bell} alt="Notifications" style={styles.icon} />

          <button style={styles.login}>
            <img src={Login} alt="Login" style={styles.menuIcon} />
            Masuk
          </button>
        </div>
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    width: "100%",
    borderBottom: "1px solid #eee",
    backgroundColor: "#fff",
  },

  container: {
    maxWidth: "975px",
    margin: "0 auto",
    padding: "15px 20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  logoImage: {
    width: "100px",
    height: "auto",
  },

  searchBox: {
    display: "flex",
    alignItems: "center",
    padding: "6px",
    borderRadius: "999px",

    background: `
            linear-gradient(#fff, #fff) padding-box,
            linear-gradient(90deg, #F3E7FF00, #E4CAFF, #F3E7FF00) border-box`,

    border: "3px solid transparent",

    boxShadow: "0 0 0 6px rgba(228,202,255,0.35)",
  },

  icon: {
    width: "20px",
    height: "20px",
    marginRight: "8px",
    marginLeft: "12px",
    cursor: "pointer",
  },

  input: {
    border: "none",
    outline: "none",
    padding: "10px 16px",
    width: "300px",
    fontSize: "14px",
    backgroundColor: "transparent",
  },

  button: {
    display: "flex",
    alignItems: "center",
    padding: "10px 18px",
    borderRadius: "999px",
    border: "none",
    backgroundColor: "#7c3aed",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "500",
  },

  buttonIcon: {
    width: "16px",
    height: "16px",
    marginRight: "6px",
  },

  menu: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },

  login: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    padding: "6px 16px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    backgroundColor: "#09080b",
    color: "#fff",
  },

  menuIcon: {
    width: "16px",
    height: "16px",
  },
};

export default Navbar;
