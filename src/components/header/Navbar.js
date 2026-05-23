
export default function Navbar() {
    return (
        <nav className="navbar">
            <ul className="nav-links">
                <li><a href="/" role="button">Home</a></li>
                <li><a href="/#about" role="button">About</a></li>
                <li><a href="/menu" role="button">Menu</a></li>
                <li><a href="/booking" role="button">Reservations</a></li>
                <li><a href="/order" role="button">Order Online</a></li>
                <li><a href="/login" role="button">Login</a></li>
            </ul>
        </nav>
    );
}
