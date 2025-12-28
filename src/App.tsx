import { Route } from "react-router-dom";
import SlideRoutes from "react-slide-routes";
import Home from "./pages/Home";
import Portfolio from "./pages/Portfolio";
import Header from "./components/Header";
import "./App.scss";

function App() {
  return (
    <>
      <Header />
      <main>
        <SlideRoutes>
          <Route path="/" element={<Home />} />
          <Route path="/portfolio" element={<Portfolio />} />
        </SlideRoutes>
      </main>
    </>
  );
}

export default App;
