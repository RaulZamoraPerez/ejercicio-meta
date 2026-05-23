import { Karla, Markazi_Text } from "next/font/google";
import "./css/global.utils.css";
import "./css/global.typography.css";
import "./css/global.colors.css";
import "./css/global.layout.css";
import "./css/layout/header.css";
import "./css/layout/container.css";
import "./css/layout/footer.css";
import "./css/global.components.css";
import Footer from "@/components/Footer";
import Header from "@/components/header/Header";

const karla = Karla({
  variable: "--font-karla",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const markazi = Markazi_Text({
  variable: "--font-markazi",
  subsets: ["latin"],
  weight: ["400", "600"],
});

const TITLE = "Little Lemon Restaurant App";
const DESCRIPTION = "A restaurant app for Little Lemon, showcasing the menu and allowing users to make reservations.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "http://localhost:3000/",
    siteName: "Little Lemon",
    images: [
      {
        url: "/images/restaurant.jpg",
        width: 1200,
        height: 630,
        alt: "Little Lemon Image",
      },
    ],
    locale: "en_US",
    type: "website",
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-arp="">
      <body className={`${markazi.variable} ${karla.variable} antialiased`}>
        <div className="pusher">
          <Header />
          <main>
            {children}
          </main>
        </div>
        <Footer />
      </body>
    </html>
  );
}
