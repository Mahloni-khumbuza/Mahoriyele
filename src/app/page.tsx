import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Chisanyama from "@/components/Chisanyama";
import CarWash from "@/components/CarWash";
import Pool from "@/components/Pool";
import CarService from "@/components/CarService";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Booking from "@/components/Booking";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Chisanyama />
      <CarWash />
      <Pool />
      <CarService />
      <Gallery />
      <Testimonials />
      <Booking />
      <Contact />
    </>
  );
}
