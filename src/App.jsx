import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Skills from "./pages/Skills";
import Contact from "./pages/Contact";

const App = () => (
  <div className="bg-[#070a12] text-white overflow-x-hidden selection:bg-indigo-500/30 selection:text-indigo-200">
    <Navbar />
    <main>
      <Home />
      <About />
      <Projects />
      <Skills />
      <Contact />
    </main>
    <footer className="py-8 text-center border-t border-white/5">
      <p className="text-gray-600 text-sm">
        &copy; {new Date().getFullYear()} Muhammad Afnan &mdash; Built with React & Tailwind CSS
      </p>
    </footer>
  </div>
);

export default App;
