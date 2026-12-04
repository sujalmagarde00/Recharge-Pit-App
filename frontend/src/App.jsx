import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Weather from "./pages/Weather";
import Rainfall from "./pages/Rainfall";
import SlopeDirection from "./pages/SlopeDirection";
import WaterFlowDirection from "./pages/WaterFlowDirection";
import RechargePitIdentifier from "./pages/RechargePitIdentifier";
import SoilAnalysis from "./pages/SoilAnalysis";
import GroundWaterLevel from "./pages/GroundWaterLevel";
import History from "./pages/History";
function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/home"
          element={<Home />}
        />

        <Route
          path="/weather"
          element={<Weather />}
        />

        <Route
          path="/rainfall"
          element={<Rainfall />}
        />
        <Route
          path="/slopedirection"
          element={<SlopeDirection />}
        />
        <Route
          path="/waterflowdirection"
          element={<WaterFlowDirection />}
        />
        <Route
          path="/recharge-pit"
          element={<RechargePitIdentifier />}
        />
        <Route
          path="/soil-analysis"
          element={<SoilAnalysis />}
        />
        <Route
          path="/ground-water-level"
          element={<GroundWaterLevel />}
        />
        <Route
          path="/history"
          element={<History />}
        />
      </Routes>
    </BrowserRouter>

  );
}

export default App;