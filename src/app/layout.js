import Navbar from "@/globalComponents/Navbar";
import "./globals.css";
import Footer from "@/globalComponents/Footer";
import Cart from "@/globalComponents/Cart";
import { CartProvider } from "@/context/CartContext";
import FirstVisitModal from "./FirstVisitModal";
import { ToastContainer } from "react-toastify";

export const metadata = {
  title: "Fusion Fillings - Delicious Momos, Home Kitchen",
  description:
    "Home-based kitchen in Pakistan delivering fresh, flavorful momos.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ToastContainer
          position="top-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />
        <CartProvider>
          <Cart />
          <div className="fixed top-0 left-0 right-0 z-50">
            <Navbar />
          </div>
          {children}
          <Footer />
          <FirstVisitModal />
        </CartProvider>
      </body>
    </html>
  );
}
