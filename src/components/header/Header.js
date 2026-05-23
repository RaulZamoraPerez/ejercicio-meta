import { BRAND_NAME } from '@/constants';
import Navbar from '@/components/header/Navbar';

export default function Header() {
    return (
        <header>
            <div className="container">
                <img src="/logos/logo_main.png" alt={`${BRAND_NAME} Logo`} className="header-logo" />
                <Navbar />
            </div>
        </header>
    );
}
