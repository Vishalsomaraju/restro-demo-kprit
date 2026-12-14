import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Veg from "./pages/Veg";
import NonVeg from "./pages/NonVeg";
import Drinks from "./pages/Drinks";
import AboutUs from "./pages/AboutUs";
import Cart from "./pages/Cart";

function App() {
  let cartItems = useSelector((globalState) => globalState.cart);

  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar cartCount={cartItems.length} />

        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/veg" element={<Veg cartItems={cartItems} />} />
            <Route path="/nonveg" element={<NonVeg cartItems={cartItems} />} />
            <Route path="/drinks" element={<Drinks cartItems={cartItems} />} />
            <Route path="/aboutus" element={<AboutUs />} />
            <Route path="/cart" element={<Cart items={cartItems} />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
