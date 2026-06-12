import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Analyzer from "./pages/Analyzer";
import Home from "./pages/Home";

export default function App() {
  return (
    <Router>
      <div className="bg-gray-950 min-h-screen flex items-center justify-center p-6 font-sans text-gray-200">
        <Routes>
          {/* Route par défaut : Page d'accueil */}
          <Route path="/" element={<Home />} />

          {/* Route vers l'application de tri */}
          <Route path="/analyzer" element={<Analyzer />} />
        </Routes>
      </div>
    </Router>
  );
}
