import React, { useEffect, useRef, useState } from "react";
import "./App.css";

export default function HeroSection() {
  const headlineRef = useRef();
  const statsRef = useRef();
  const carRef = useRef();
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    // --- Headline letters animation on page load ---
    const letters = headlineRef.current.textContent.split("");
    headlineRef.current.textContent = "";
    letters.forEach((letter, i) => {
      const span = document.createElement("span");
      span.textContent = letter;
      span.style.opacity = 0;
      span.style.transform = "translateY(50px)";
      span.style.transition = `all 0.5s ease-out ${i * 0.05}s`;
      headlineRef.current.appendChild(span);
      setTimeout(() => {
        span.style.opacity = 1;
        span.style.transform = "translateY(0)";
      }, 50);
    });

    // --- Stats animation ---
    const statsItems = statsRef.current.children;
    Array.from(statsItems).forEach((item, i) => {
      item.style.opacity = 0;
      item.style.transform = "translateY(20px)";
      item.style.transition = `all 0.5s ease-out ${0.5 + i * 0.2}s`;
      setTimeout(() => {
        item.style.opacity = 1;
        item.style.transform = "translateY(0)";
      }, 100);
    });

    // --- Scroll animation ---
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="hero">
      <h1 ref={headlineRef} className="headline">
        W E L C O M E I T Z F I Z Z
      </h1>
      <div ref={statsRef} className="stats">
        <div>90% Satisfaction</div>
        <div>50+ Projects</div>
        <div>24/7 Support</div>
      </div>
      <div
        ref={carRef}
        className="car"
        style={{ transform: `translateX(${scrollY * 0.5}px)` }}
      ></div>
    </section>
  );
}