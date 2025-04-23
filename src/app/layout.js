import Navbar from "@/globalComponents/Navbar";
import "./globals.css";
import Footer from "@/globalComponents/Footer";

export const metadata = {
  title: "Fusion Fillings - Delicious Momos, Home Kitchen",
  description: "Home-based kitchen in Pakistan delivering fresh, flavorful momos like Steamy, Tandoori, and Peri Peri.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`antialiased relative`}>
        <div className="fixed top-0 left-0 right-0 z-50">
          <Navbar />
        </div>
        {children}
        <Footer />
      </body>
    </html>
  );
}
