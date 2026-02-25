
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { NavBar } from "./components/NavBar";
import { Banner } from "./components/Banner";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Milestone } from "./components/Milestone";
import { ReadyMadeSoftware } from "./components/ReadyMadeSoftware";

function App() {
  return (
    <div className="App">
      <NavBar />
      <Banner />
      <Milestone />
      <Skills />
      <Projects />
      <ReadyMadeSoftware />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;