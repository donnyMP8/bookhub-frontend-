import { Routes, Route } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";

// Pages
import Home from "./pages/Home";
import Bookshop from "./pages/Bookshop";
import Library from "./pages/Library";
import BookDetails from "./pages/BookDetails";
import BorrowHistory from "./pages/BorrowHistory";
import Profile from "./pages/Profile";

function App() {
  return (
    <>
      <Navbar />

      <div className="page-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/bookshop" element={<Bookshop />} />
          <Route path="/library" element={<Library />} />
          <Route path="/book/:id" element={<BookDetails />} />
          <Route path="/history" element={<BorrowHistory />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
