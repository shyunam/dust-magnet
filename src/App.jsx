import { Route, Routes } from "react-router-dom";
import Navigation from "./components/common/Navigation";
import HomePage from "./pages/HomePage";
import DustMagnet2DPage from "./pages/DustMagnet2DPage";
import DustMagnet25DPage from "./pages/DustMagnet25DPage";

export default function App() {
  return (
    <>
      <Navigation/>
      <Routes>
        <Route path="/" element={<HomePage/>}/>
        <Route path="/2d" element={<DustMagnet2DPage/>}/>
        <Route path="/2.5d" element={<DustMagnet25DPage/>}/>
        <Route path="*" element={<HomePage/>}/>
      </Routes>
    </>
  );
}
