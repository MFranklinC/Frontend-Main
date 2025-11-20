import React, { useEffect } from "react";
import "../styles/Hero.css";

function Hero() {
  useEffect(() => {
    // Animate "New Arrivals"
    const titleLetters = document.querySelectorAll(".hero h1 span");
    titleLetters.forEach((letter, index) => {
      setTimeout(() => {
        letter.classList.add("show");
      }, index * 80);
    });

    // Animate "Trendy styles just for you!"
    const subtitleLetters = document.querySelectorAll(".animated-text span");

    const animateSubtitle = () => {
      subtitleLetters.forEach((letter, index) => {
        setTimeout(() => {
          letter.classList.add("show");
        }, index * 80);
      });

      // Fade out
      setTimeout(() => {
        subtitleLetters.forEach((letter, index) => {
          setTimeout(() => {
            letter.classList.remove("show");
          }, index * 50);
        });
      }, 4000);

      // Repeat animation
      setTimeout(animateSubtitle, 8000);
    };

    animateSubtitle();
  }, []);

  const title = "New Arrivals";
  const subtitle = "Trendy styles just for you!";

  return (
    <section className="hero">
      <div className="hero-content">
        <h1>
          {title.split("").map((char, i) => (
            <span key={i}>{char}</span>
          ))}
        </h1>

        <p className="animated-text">
          {subtitle.split("").map((char, i) => (
            <span key={i}>{char}</span>
          ))}
        </p>

        <div className="hero-btn-container">
          <button className="shop-btn">Shop Now</button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
