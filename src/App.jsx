import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./Home";
import Veg from "./Veg";
import NonVeg from "./NonVeg";
import AboutUs from "./AboutUs";
import Cart from "./Cart";

function App() {
  let cartItems = useSelector((globalState) => globalState.cart);

  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-[#f3f1e7] text-[#1a1a1a]">
        <Navbar cartCount={cartItems.length} />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/veg" element={<Veg cartItems={cartItems} />} />
            <Route path="/nonveg" element={<NonVeg cartItems={cartItems} />} />
            <Route path="/cart" element={<Cart items={cartItems} />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
