import Preloader from "../components/Preloader";
import Header from "../components/Header";
import Intro from "../components/Intro";
import About from "../components/About";
import Works from "../components/Works";
import Numbers from "../components/Numbers";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Preloader />
      <div id="page" className="s-pagewrap">
        {/* <Header /> */}
        <Intro />
        <About />
        <Works />
        <Numbers />
        <Footer />
      </div>
    </>
  );
}
