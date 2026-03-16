import trendingIcon from "../assets/trending-up.svg"
import checkIcon from "../assets/circle-check.svg"

function TrendingSection() {

  
  return (
    <div style={styles.container}>

      <div style={styles.trendingTitle}>
        <img src={trendingIcon} alt="trending" style={styles.trendingIcon}/>
        <span>Trending</span>
      </div>

      <div style={styles.tags}>
        {tags.map((tag, index) => (
          <div key={index} style={styles.tag}>
            <span>{tag}</span>
            {index <2 &&(<img src={checkIcon} alt="check" style={styles.checkIcon}/>)}
          </div>
        ))}
      </div>

    </div>
  )
}

const tags = [
  "Raja Ampat",
  "Haji",
  "Haji 2025",
  "Indonesia vs China",
  "Idul Adha 2025",
  "Indonesia Open",
  "MotoGP",
  "Liga Champions",
  "Pilpres 2029",
  "Teknologi AI",
  "Startup Indonesia"
]

const styles = {

  container: {
    border: "2px solid #7c3aed",
    borderRadius: "12px",
    padding: "12px 16px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    maxWidth: "950px",
    width: "100%",
    gap: "16px",
    margin: "15px auto"
  },

  trendingTitle: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    color: "#7c3aed",
    fontWeight: "600"
  },

  trendingIcon: {
    width: "18px",
    height: "18px"
  },

  tags: {
    display: "flex",
    gap: "15px",
    overflowX: "auto",
    whitespace: "nowrap",
    scrollbarWidth: "none",
  },

  tag: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    backgroundColor: "#f3f4f6",
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "13px",
    cursor: "pointer",
    flexShrink: "0",
  },

  checkIcon: {
    width: "14px",
    height: "14px"
  }

}
export default TrendingSection