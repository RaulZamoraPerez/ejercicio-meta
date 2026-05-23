import { BRAND_NAME } from '../constants';

export default function Footer() {
    const ALT_BRAND_NAME = `${BRAND_NAME} Logo`;
    return (
        <footer>
            <div className="container footer-grid">
                <div className="footer-item">
                    <img src="/logos/mono_white_1.png" alt={ALT_BRAND_NAME} className="footer-logo" />
                </div>
                <div className="footer-item">
                    <h3>Navigation</h3>
                    <a href="#">About</a>
                    <a href="#">Menu</a>
                    <a href="#">Reservations</a>
                    <a href="#">Order Online</a>
                    <a href="#">Login</a>
                </div>
                <div className="footer-item">
                    <h3>Contact</h3>
                    <a href="#">Address</a>
                    <a href="#">Email</a>
                    <a href="#">Phone</a>
                </div>
                <div className="footer-item">
                    <h3>Social Media</h3>
                    <a href="#">Twitter</a>
                    <a href="#">Facebook</a>
                    <a href="#">Instagram</a>
                </div>
            </div>
        </footer>
    );
}
