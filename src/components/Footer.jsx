import OmnitrixFace from "./OmnitrixFace";
import "./Footer.css";

export default function Footer({ era }) {
  return (
    <footer className="footer">
      <OmnitrixFace variant={era.id} color={era.theme.accent} className="footer__omni" />
      <p className="footer__line">
        “It started when an alien device did what it did…”
      </p>
      <p className="footer__legal">
        A non-commercial fan tribute. Ben 10 and all related characters are trademarks of Cartoon Network /
        Warner Bros. Discovery. Alien facts are sourced from the community-run{" "}
        <a href="https://ben10.fandom.com/" target="_blank" rel="noreferrer">Ben 10 Wiki</a>.
      </p>
      <a href="#home" className="footer__top">Back to the top ▲</a>
    </footer>
  );
}
