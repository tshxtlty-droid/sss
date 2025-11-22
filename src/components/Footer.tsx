import { Language } from '../types';
import { translations } from '../data/translations';

interface FooterProps {
  currentLanguage: Language;
}

const Footer = ({ currentLanguage }: FooterProps) => {
  return (
    <footer>
      <div className="container">
        <div className="social-links">
          <a
            href="https://www.instagram.com/lumicoffeee?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa-brands fa-instagram"></i>
          </a>
        </div>
        <p>{translations[currentLanguage].copyright}</p>
      </div>
    </footer>
  );
};

export default Footer;
