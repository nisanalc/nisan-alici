import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Problem from "@/components/Problem";
import Story from "@/components/Story";
import Experience from "@/components/Experience";
import Belief from "@/components/Belief";
import Testimonial from "@/components/Testimonial";
import Steps from "@/components/Steps";
import About from "@/components/About";
import FromTheBlog from "@/components/FromTheBlog";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Services />
        <Problem />
        <Story />
        <Experience />
        <Belief />
        <Testimonial />
        <Steps />
        <About />
        <FromTheBlog />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
