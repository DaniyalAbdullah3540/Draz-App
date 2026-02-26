import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/bothNavbar";
import Home from "./Pages/Home";
import Footer from "./Components/Footer";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [scrollToProducts, setScrollToProducts] = useState(false);

  const handleSearch = (value, shouldScroll = true) => {
    setSearchTerm(value);
    if (shouldScroll) {
      setScrollToProducts(true);
    }
  };

  return (
    <Router>
      <Navbar onSearch={handleSearch} />
      <Routes>
        <Route
          path="/"
          element={
            <Home
              searchTerm={searchTerm}
              scrollToProducts={scrollToProducts}
              setScrollToProducts={setScrollToProducts}
            />
          }
        />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
