import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";
import Home from "./pages/Home";
import Veg from "./pages/Veg";
import NonVeg from "./pages/NonVeg";
import Drinks from "./pages/Drinks";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import SignUp from "./pages/SignUp";
import SignIn from "./pages/SignIn";
import Profile from "./pages/Profile";

// Shown when someone visits a web address that does not exist on this site
function NotFound() {
  return (
    <section className="not-found-section">
      <h1 className="not-found-title">Page not found</h1>
      <p className="not-found-copy">
        The page you requested is unavailable. Return to the Coral Cove menu to
        continue browsing.
      </p>
      <Link to="/" className="not-found-link">
        Back to Home
      </Link>
    </section>
  );
}

function App() {
  // Gets the current list of cart items from shared storage so we can pass it to the navbar and menu pages
  let cartItems = useSelector((globalState) => globalState.cart);

  return (
    // Connects each URL path (like /veg or /cart) to the page that should appear on screen
    <BrowserRouter>
      <div className="app-shell">
        <ScrollProgress />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <Navbar cartCount={cartItems.length} />

        <main id="main-content" className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/veg" element={<Veg cartItems={cartItems} />} />
            <Route path="/nonveg" element={<NonVeg cartItems={cartItems} />} />
            <Route path="/drinks" element={<Drinks cartItems={cartItems} />} />
            <Route path="/cart" element={<Cart items={cartItems} />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
