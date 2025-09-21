import { NavLink, Routes, Route } from "react-router-dom";
import "./App.css";

import PostQuestion from "./pages/PostQuestion.jsx";
import PricingPage from "./pages/PricingPage.jsx";
import PaymentSuccess from "./pages/PaymentSuccess.jsx";
import PaymentCancel from "./pages/PaymentCancel.jsx";

function Home() {
  return (
    <section className="hero">
      <h1 className="welcome">Welcome — use the links above.</h1>
    </section>
  );
}

export default function App() {
  return (
    <div className="shell">
      <header className="site-header">
        <nav className="nav">
          <NavLink to="/" end className="nav-link">
            Home
          </NavLink>
          <NavLink to="/post" className="nav-link">
            Post
          </NavLink>
          <NavLink to="/plans" className="nav-link">
            Plans
          </NavLink>
        </nav>
      </header>

      <main className="site-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/post" element={<PostQuestion />} />
          <Route path="/plans" element={<PricingPage />} />
          <Route path="/payment/success" element={<PaymentSuccess />} />
          <Route path="/payment/cancel" element={<PaymentCancel />} />
        </Routes>
      </main>
    </div>
  );
}
