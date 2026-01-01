import "./App.css";
import { Routes, Route } from "react-router-dom";
import MainLayout from "./Layout/Mainlayout.jsx";
import Home from "./Pages/Home.jsx";
import Cart from "./Pages/Cart.jsx";
import Login from "./Pages/Login.jsx";
import Youraccount from "./Pages/Youraccount.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Your-account" element={<Youraccount />} />


      </Route>
    </Routes>
  );
}
