import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-brand">
            <span className="footer-icon">👁️</span>
            <div className="footer-brand-text">
              <h3>DGC Chakshu</h3>
              <p>See • Find • Navigate</p>
            </div>
          </div>

          <div className="footer-links">
            <div className="footer-section">
              <h4>Campus</h4>
              <ul>
                <li><Link to="/blocks">Blocks</Link></li>
                <li><Link to="/departments">Departments</Link></li>
                <li><Link to="/facilities">Facilities</Link></li>
              </ul>
            </div>

            <div className="footer-section">
              <h4>Directory</h4>
              <ul>
                <li><Link to="/faculty">Faculty</Link></li>
                <li><Link to="/search">Search</Link></li>
              </ul>
            </div>

            <div className="footer-section">
              <h4>Information</h4>
              <ul>
                <li><a href="#about">About</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">
            © {currentYear} DGC Chakshu - Dronacharya Government College, Gurugram
          </p>
          <p className="disclaimer">
            Developed by DGC Tech Army Club
          </p>
          <p className="data-notice">
            <small>
              Note: Campus information is being verified. 
              Some data may be demo/placeholder until officially verified.
            </small>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
