import { BrowserRouter, Routes, Route } from "react-router-dom";

import Mainlayout from "./layouts/Mainlayout";
import Home from "./pages/Home";
import DestinationDetails from "./Component/Destinationdetails";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Mainlayout />}>
          <Route index element={<Home />} />
          <Route path="destination/:desti" element={<DestinationDetails />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;