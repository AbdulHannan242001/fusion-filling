import About from "@/Components/Home/About";
import AboutCTA from "@/Components/Home/AboutCTA";
import Banner from "@/Components/Home/Banner";
import Gallery from "@/Components/Home/Gallery";
import MenuOverview from "@/Components/Home/MenuOverview";
import Testimonials from "@/Components/Home/Testimonials";
import Image from "next/image";

export default function Home() {
  return (
    <main>
      <Banner />
      <About />
      <Gallery />
      <MenuOverview />
      <AboutCTA />
      <Testimonials />
    </main>
  );
}
