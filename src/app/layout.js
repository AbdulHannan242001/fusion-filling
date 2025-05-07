import Navbar from "@/globalComponents/Navbar";
import "./globals.css";
import Footer from "@/globalComponents/Footer";
import Cart from "@/globalComponents/Cart";
import { CartProvider } from "@/context/CartContext";
import FirstVisitModal from "./FirstVisitModal";
import { ToastContainer } from "react-toastify";
import Head from "next/head";

export const metadata = {
  title: "Fusion Fillings | Momos & Home Kitchen in Pakistan",
  description:
    "Order fresh, flavorful momos from Fusion Fillings, a home-based kitchen in Pakistan. Enjoy delicious, handmade dumplings delivered to you!",
  keywords: [
    "momos",
    "home kitchen",
    "Pakistan",
    "Fusion Fillings",
    "dumplings",
    "food delivery",
    "fresh momos",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon" },
      { url: "/assets/favicon_io/android-chrome-192x192.png", type: "image/png", sizes: "192x192" },
      { url: "/assets/favicon_io/android-chrome-512x512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      { url: "/assets/favicon_io/apple-touch-icon.png", type: "image/png", sizes: "180x180" },
    ],
  },
  openGraph: {
    title: "Fusion Fillings | Delicious Momos from a Home Kitchen",
    description:
      "Discover Fusion Fillings, a Pakistan-based home kitchen delivering fresh, handmade momos. Order now for a delightful dumpling experience!",
    url: "https://www.fusionfillings.com",
    siteName: "Fusion Fillings",
    images: [
      {
        url: "/assets/favicon_io/android-chrome-192x192.png",
        width: 192,
        height: 192,
        alt: "Fusion Fillings Momos",
      },
    ],
    locale: "en_PK",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://www.fusionfillings.com",
  },
  viewport: "width=device-width, initial-scale=1.0",
  themeColor: "#eea92a",
  verification: {
    google: "SNgeBDgMbAvopoM5Xw_K7gGBV14kv1uho-9D8dIDrYA",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Fusion Fillings",
              url: "https://www.fusionfillings.com",
              logo: "https://www.fusionfillings.com/assets/favicon_io/android-chrome-512x512.png",
              sameAs: [
                "https://www.instagram.com/fusionfillings"
              ]
            }),
          }}
        />
      </Head>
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
