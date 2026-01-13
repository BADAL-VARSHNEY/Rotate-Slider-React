import { useState } from "react";
import "./RotateSlider.css";

const ANIMATION_DURATION = 2000;

const RotateSlider = ({ images = [] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState("next");
  const [isAnimating, setIsAnimating] = useState(false);

  if (!images.length) return null;

  const nextSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setDirection("next");

    setCurrentIndex((prev) => (prev + 1) % images.length);

    setTimeout(() => {
      setIsAnimating(false);
    }, ANIMATION_DURATION);
  };

  const prevSlide = () => {
    if (isAnimating) return;

    setIsAnimating(true);
    setDirection("prev");

    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);

    setTimeout(() => {
      setIsAnimating(false);
    }, ANIMATION_DURATION);
  };

  return (
    <div className="slider-wrapper">
      <div className="scene">
        <div className="nav-zone left" onClick={prevSlide} />

        <div className="nav-zone right" onClick={nextSlide} />
        {images?.map((img, index) => (
          <div
            key={index}
            className="slide"
            data-current={index === currentIndex}
            data-direction={direction}
          >
            <div className="image">
              <div
                className="background"
                style={{ "--bg-image": `url(${img})` }}
              />
            </div>

            <div className="image">
              <div className="-clip -rounded -outer">
                <div
                  className="background"
                  style={{ "--bg-image": `url(${img})` }}
                />
              </div>
            </div>

            <div className="image">
              <div className="-clip -rounded -inner">
                <div
                  className="background"
                  style={{ "--bg-image": `url(${img})` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="controls">
        <button onClick={prevSlide} disabled={isAnimating}>
          ◀ Prev
        </button>
        <button onClick={nextSlide} disabled={isAnimating}>
          Next ▶
        </button>
      </div>
    </div>
  );
};

export default RotateSlider;
