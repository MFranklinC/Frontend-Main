import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Catalog from "./components/Catalog";
import MixMatch from "./components/MixMatch";
import PromoBanner from "./components/PromoBanner";
import Community from "./components/Community";
import QuickLinks from "./components/QuickLinks";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Catalog />
      <MixMatch />
      <PromoBanner />
      <Community />
      <QuickLinks />
      <Footer />
    </div>
  );
}

export default App;
