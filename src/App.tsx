import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import MoviePage from "./pages/MoviePage.jsx";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<MoviePage />} />
      </Routes>
    </div>
  );
}
