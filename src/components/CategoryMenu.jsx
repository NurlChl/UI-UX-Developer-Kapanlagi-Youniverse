import { Link } from "react-router-dom";
import arrowDown from "../assets/chevron-down.svg";
import { useState } from "react";
function CategoryMenu() {
  const [open, setOpen] = useState(false);
  const categories = [
    "NEWS",
    "POLITIK",
    "EKONOMI",
    "ARTIS",
    "TRENDING",
    "TEKNO",
    "OTO",
    "DUNIA",
    "GAYA",
    "SEHAT",
    "BOLASPORT",
    "FOTO",
    "VIDEO",
    "LAINNYA",
  ];
  return (
    <div style={styles.container}>
      {categories.map((item, index) =>
        item === "LAINNYA" ? (
          <div
            key={index}
            style={styles.moreMenu}
            onClick={() => setOpen(!open)}
          >
            <span style={styles.item}>{item}</span>

            <img src={arrowDown} style={styles.arrowIcon} />
            {open && (
              <div style={styles.dropdown}>
                <div style={styles.dropdownItem}>Lorem</div>
                <div style={styles.dropdownItem}>Lorem</div>
                <div style={styles.dropdownItem}>Lorem</div>
              </div>
            )}
          </div>
        ) : (
          <Link to="/detail" key={index} style={{ textDecoration: "none" }}>
            <span key={index} style={styles.item}>
              {item}
            </span>
          </Link>
        ),
      )}
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    gap: "24px",
    padding: "16px 0",
    fontSize: "14px",
    fontWight: "600",
  },

  item: {
    cursor: "pointer",
    color: "#222",
  },

  moreMenu: {
    display: "flex",
    alignItems: "center",
    gap: "4px",
    cursor: "pointer",
    position: "relative",
  },

  arrowIcon: {
    width: "14px",
    height: "14px",
  },

  dropdown: {
    position: "absolute",
    top: "40px",
    backroundColor: "#fff",
    border: "1px solid #eee",
    borderRadius: "6px",
    padding: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },

  dropdownItem: {
    padding: "6px 12px",
    cursor: "pointer",
  },
};

export default CategoryMenu;
