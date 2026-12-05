import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Problem from "@/components/Problem";
import Story from "@/components/Story";
import Experience from "@/components/Experience";
import Belief from "@/components/Belief";
import Testimonial from "@/components/Testimonial";
import Steps from "@/components/Steps";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Marquee />
        <Problem />
        <Story />
        <Experience />
        <Belief />
        <Testimonial />
        <Steps />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
