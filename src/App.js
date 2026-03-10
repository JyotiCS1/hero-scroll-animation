import React from "react";
import HeroSection from "./HeroSection";
import "./App.css";

function App() {
  return (
    <div>
      <HeroSection />
      <section className="content">
        <p>Scroll down to see the animation effect...</p>
        <p style={{ marginTop: "1000px" }}>End of page</p>
      </section>
    </div>
  );
}

export default App;
