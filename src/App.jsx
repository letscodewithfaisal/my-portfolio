
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Manage from "./pages/Manage";

const App = () => {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#09090e] text-white">
      

      <main>
        <Routes>
          <Route path="/manage" element={<Manage />} />
          <Route path="/" element={<Home />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
