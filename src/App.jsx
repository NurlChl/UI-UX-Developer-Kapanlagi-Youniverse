import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import CategoryMenu from "./components/CategoryMenu";
import HeadlineBanner from "./components/HeadlineBanner";
import Footer from "./components/Footer";

import HomePage from "./components/HomePage";
import DetailPage from "./components/DetailPages/DetailPage";

function App() {
  return (
    <div>
      <Navbar />
      <CategoryMenu />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/detail" element={<DetailPage />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
