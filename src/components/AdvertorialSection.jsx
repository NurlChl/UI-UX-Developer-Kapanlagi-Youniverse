import ad1 from '../assets/img/thumbnail.svg'
import ad2 from '../assets/img/thumbnail2.svg'
import ad3 from '../assets/img/thumbnail3.svg'
import ad4 from '../assets/img/thumbnail4.svg'

function AdvertorialSection() {
    const articles = [
        {
            id: 1,
            title: "Bahan Dapur Bikin Bye Jerawat",
            image: ad1
        },
        {
            id: 2,
            title: "Inovasi 'Gila' Dari GITEX 2025",
            image: ad2
        },
        {
            id: 3,
            title: "Inovasi 'Gila' Dari GITEX 2025",
            image: ad3
        },
        {
            id: 4,
            title: "KKN di Desa Penari dan Sel...",
            image: ad4
        }
    ]

    const styles = {
        container: {
            maxWidth: "980px",
            margin: "28px auto",
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "20px"
        },

        card: {
            cursor: "pointer",
            textAlign: "left"
        },

        image: {
            width: "100%",
            height: "140px",
            objectFit: "cover",
            borderRadius: "8px"
        },
        
        title: {
            fontSize: "16px",
            fontWeight: "700",
            marginTop: "8px",
            textAlign: "left"
        },

        label: {
            fontSize: "12px",
            color: "$999",
            marginTop: "4px",
        }
    }

    return (
        <div style={styles.container}>
            {articles.map((article) => (
                <div key={article.id} style={styles.card}>
                    <img src={article.image} alt="advertorial" style={styles.image} />
                    <p style={styles.title}>
                        {article.title}
                    </p>
                    <span style={styles.label}>Advertorial</span>
                </div>
            ))}
        </div>
    )
}

export default AdvertorialSection