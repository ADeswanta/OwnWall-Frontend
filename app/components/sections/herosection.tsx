"use client";

import { Carousel } from "react-bootstrap";

interface Slide {
  title: string;
  subtitle: string;
  imageUrl: string;
}

const HeroSection = () => {
  const slides: Slide[] = [
    {
      title: "The best place for best wallpapers",
      subtitle: "We offer the best wallpapers from all over the world.",
      imageUrl: "/images/banner-1.jpg",
    },
    {
      title: "High quality wallpapers",
      subtitle: "Our wallpapers are includes the highest resolution and quality.",
      imageUrl: "/images/banner-2.png",
    },
    {
      title: "Free to use",
      subtitle: "You can use our wallpapers for free. No need to pay anything.",
      imageUrl: "/images/banner-3.png",
    }
  ];

  return (
    <Carousel fade interval={4000} data-bs-theme="light">
      { slides.map((slide, index) =>
          <Carousel.Item key={index}>
            <div style={{
              backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0) 50%, rgba(0,0,0,0.75)), url(${slide.imageUrl})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              height: '60vh'
            }}></div>
            <Carousel.Caption>
              <h1 className="display-4 fw-bold">{slide.title}</h1>
              <p className="lead">{slide.subtitle}</p>
            </Carousel.Caption>
          </Carousel.Item>
        )
      }
    </Carousel>
  )
}

export default HeroSection;