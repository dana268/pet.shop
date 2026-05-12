import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/layout/Navbar";

import Home from "./pages/user/Home";
import Login from "./pages/user/Login";
import Register from "./pages/user/Register";
import Products from "./pages/user/Products";
import Pets from "./pages/user/Pets";
import Cart from "./pages/user/Cart";
import Feedback from "./pages/user/Feedback";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/products" element={<Products />} />

        <Route path="/pets" element={<Pets />} />

        <Route path="/cart" element={<Cart />} />

        <Route path="/feedback" element={<Feedback />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;