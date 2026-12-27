
import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { gsap } from "gsap";
import front from "../assets/front img.jpg";

const FrontPage = () => {
  const navigate = useNavigate();

  const pageRef = useRef(null);
  const imageRef = useRef(null);
  const headingRef = useRef(null);
  const textRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // BACKGROUND IMAGE
      tl.fromTo(
        imageRef.current,
        { scale: 1.2, opacity: 0 },
        {
          scale: 1,
          opacity: 0.35,
          duration: 1.5,
          ease: "power2.out",
        }
      );

      // HEADING
      tl.fromTo(
        headingRef.current,
        { y: 70, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power4.out",
        },
        "-=0.8"
      );

      // DESCRIPTION
      tl.fromTo(
        textRef.current,
        { y: 35, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
        },
        "-=0.5"
      );

      // BUTTON
      tl.fromTo(
        buttonRef.current,
        { y: 25, opacity: 0, scale: 0.8 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.7,
          ease: "back.out(1.7)",
        },
        "-=0.4"
      );

      // BACKGROUND SLOW ZOOM
      gsap.to(imageRef.current, {
        scale: 1.12,
        duration: 12,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

    }, pageRef);

    return () => ctx.revert();
  }, []);

  // BUTTON HOVER ANIMATION
  const handleMouseEnter = () => {
    gsap.to(buttonRef.current, {
      scale: 1.08,
      y: -5,
      duration: 0.3,
      ease: "power2.out",
      boxShadow: "0px 0px 25px rgba(220,38,38,0.6)",
    });
  };

  const handleMouseLeave = () => {
    gsap.to(buttonRef.current, {
      scale: 1,
      y: 0,
      duration: 0.3,
      ease: "power2.out",
      boxShadow: "0px 0px 0px rgba(220,38,38,0)",
    });
  };

  return (
    <div
      ref={pageRef}
      className="relative min-h-screen w-full bg-black text-white flex flex-col md:flex-row items-center justify-center overflow-hidden px-5 sm:px-10 font-iosevka"
    >

      {/* BACKGROUND IMAGE */}
      <img
        ref={imageRef}
        src={front}
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover opacity-0"
      />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/60" />

      {/* RED GLOW */}
      <div className="absolute w-72 h-72 bg-red-700/20 blur-[120px] rounded-full" />

      {/* CONTENT */}
      <div className="relative z-10 w-full max-w-4xl text-center flex flex-col items-center justify-center gap-6">

        <h1
          ref={headingRef}
          className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight opacity-0"
        >
          Best Social App To Make
          <span className="block text-red-600">
            Closest Friends
          </span>
        </h1>

        <p
          ref={textRef}
          className="text-gray-300 text-sm sm:text-base md:text-lg max-w-xl opacity-0"
        >
          Connect, share moments, and stay close to the people who matter
          most. Your favorite conversations start here.
        </p>

        <button
          ref={buttonRef}
          onClick={() => navigate("/Signup")}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className="opacity-0 bg-red-700 hover:bg-red-800 px-8 py-3 rounded-full text-lg font-semibold transition-colors"
        >
          Get Started
        </button>

      </div>
    </div>
  );
};

export default FrontPage;
