import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";

import Home from "./pages/Home.jsx";
import Library from "./pages/Library.jsx";
import BookDetails from "./pages/BookDetails.jsx";
import Profile from "./pages/Profile.jsx";
import BorrowHistory from "./pages/BorrowHistory.jsx";
import Bookshop from "./pages/Bookshop.jsx";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/library" element={<Library />} />
        <Route path="/books/:id" element={<BookDetails />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/history" element={<BorrowHistory />} />
        <Route path="/shop" element={<Bookshop />} />
      </Routes>
    </Router>
  );
}

export default App;
