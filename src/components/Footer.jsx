import logoMerdeka from "../assets/img/icon/Logo Merdeka.svg";

import liputan6 from "../assets/img/icon/liputan.svg";
import kapanlagi from "../assets/img/icon/kpnlg.svg";
import bolanet from "../assets/img/icon/bola.svg";
import bola from "../assets/img/icon/bolacom.svg";
import merdeka from "../assets/img/icon/merdeka.svg";
import fimela from "../assets/img/icon/fimela.svg";
import brilio from "../assets/img/icon/brilio.svg";

import whatsapp from "../assets/img/icon/wa.svg";
import facebook from "../assets/img/icon/fb.svg";
import twitter from "../assets/img/icon/twitter.svg";
import instagram from "../assets/img/icon/ig.svg";
import youtube from "../assets/img/icon/yt.svg";
import tiktok from "../assets/img/icon/tt.svg";

function Footer() {
  const styles = {
    footer: {
      background: "#eef0f4",
      width: "1422px",
      padding: "20px 0",
      marginLeft: "-5px",
      marginTop: "70px",
    },

    container: {
      maxWidth: "980px",
      margin: "0 auto",
    },

    logo: {
      height: "28px",
      marginBottom: "18px",
      alignItems: "left",
      display: "flex",
    },

    menu: {
      display: "flex",
      flexWrap: "wrap",
      gap: "20px",
      fontSize: "14px",
      color: "#555",
      marginBottom: "18px",
    },

    divider: {
      borderTop: "1px solid #ddd",
      margin: "18px 0",
    },

    networkRow: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },

    network: {
      display: "flex",
      gap: "22px",
      flexWrap: "wrap",
    },

    networkItem: {
      display: "flex",
      alignItems: "center",
      gap: "6px",
      fontSize: "14px",
      color: "#444",
    },

    iconSmall: {
      width: "20px",
    },

    connect: {
      textAlign: "left",
    },

    connectTitle: {
      fontSize: "14px",
      marginBottom: "8px",
    },

    social: {
      display: "flex",
      gap: "10px",
    },

    socialIcon: {
      width: "34px",
      height: "34px",
      borderRadius: "50%",
      background: "#fff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
    },

    copyright: {
      marginTop: "20px",
      fontSize: "13px",
      color: "#666",
      textAlign: "left",
    },
  };

  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        {/* LOGO */}
        <img src={logoMerdeka} style={styles.logo} />

        {/* MENU */}
        <div style={styles.menu}>
          <span>Kontak</span>
          <span>Tentang Kami</span>
          <span>Redaksi</span>
          <span>Pedoman Media Siber</span>
          <span>Metodologi Riset</span>
          <span>Workstation</span>
          <span>Disclaimer</span>
          <span>Syarat & Ketentuan</span>
          <span>Privacy</span>
          <span>Kode Etik</span>
          <span>Sitemap</span>
          <span>Transparency Report</span>
        </div>

        <div style={styles.divider}></div>

        <div style={styles.networkRow}>
          <div style={styles.network}>
            <div style={styles.networkItem}>
              <img src={liputan6} style={styles.iconSmall} />
              <span>Liputan6</span>
            </div>

            <div style={styles.networkItem}>
              <img src={kapanlagi} style={styles.iconSmall} />
              <span>Kapanlagi.com</span>
            </div>

            <div style={styles.networkItem}>
              <img src={bolanet} style={styles.iconSmall} />
              <span>Bola.net</span>
            </div>

            <div style={styles.networkItem}>
              <img src={bola} style={styles.iconSmall} />
              <span>Bola.com</span>
            </div>

            <div style={styles.networkItem}>
              <img src={merdeka} style={styles.iconSmall} />
              <span>Merdeka.com</span>
            </div>

            <div style={styles.networkItem}>
              <img src={fimela} style={styles.iconSmall} />
              <span>Fimela.com</span>
            </div>

            <div style={styles.networkItem}>
              <img src={brilio} style={styles.iconSmall} />
              <span>Brilio.net</span>
            </div>
          </div>

          <div style={styles.connect}>
            <p style={styles.connectTitle}>Connect with Us</p>

            <div style={styles.social}>
              <div style={styles.socialIcon}>
                <img src={whatsapp} width="16" />
              </div>

              <div style={styles.socialIcon}>
                <img src={facebook} width="16" />
              </div>

              <div style={styles.socialIcon}>
                <img src={twitter} width="16" />
              </div>

              <div style={styles.socialIcon}>
                <img src={instagram} width="16" />
              </div>

              <div style={styles.socialIcon}>
                <img src={youtube} width="16" />
              </div>

              <div style={styles.socialIcon}>
                <img src={tiktok} width="16" />
              </div>
            </div>
          </div>
        </div>

        <p style={styles.copyright}>
          Copyright © 2026 Liputan6.com KLY KapanLagi Youniverse All Right
          Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
