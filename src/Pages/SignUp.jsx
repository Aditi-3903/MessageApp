
import React, { useState, useEffect, useRef } from "react";
import front from "../assets/front img.jpg";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";

const Signup = () => {
  const [activeForm, setActiveForm] = useState("signup");
  const navigate = useNavigate();

  const pageRef = useRef(null);
  const bgRef = useRef(null);
  const popupRef = useRef(null);
  const headingRef = useRef(null);
  const formRef = useRef(null);
  const tabLineRef = useRef(null);

  // INITIAL PAGE ANIMATION
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.fromTo(
        bgRef.current,
        { scale: 1.2, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.5, ease: "power2.out" }
      )
        .fromTo(
          popupRef.current,
          { opacity: 0, scale: 0.8, y: 60 },
          { opacity: 1, scale: 1, y: 0, duration: 0.9, ease: "back.out(1.5)" },
          "-=0.8"
        )
        .fromTo(
          headingRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6 },
          "-=0.4"
        );

      // SLOW BACKGROUND ZOOM
      gsap.to(bgRef.current, {
        scale: 1.12,
        duration: 12,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // BACKGROUND GLOW
      gsap.to(".background-glow", {
        scale: 1.3,
        opacity: 0.4,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  // FORM SWITCH ANIMATION
  useEffect(() => {
    if (!formRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        formRef.current.children,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: "power2.out",
        }
      );

      gsap.to(tabLineRef.current, {
        x: activeForm === "signin" ? "0%" : "100%",
        duration: 0.45,
        ease: "power3.inOut",
      });
    }, pageRef);

    return () => ctx.revert();
  }, [activeForm]);

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/homepage");
  };

  const inputClass =
    "w-full p-3 rounded-lg bg-white text-black outline-none focus:ring-2 focus:ring-red-700 transition duration-300";

  return (
    <div
      ref={pageRef}
      className="relative min-h-screen w-full bg-black flex justify-center items-center overflow-hidden px-4 py-8 font-iosevka"
    >
      {/* BACKGROUND IMAGE */}
      <img
        ref={bgRef}
        src={front}
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover opacity-70"
      />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/70" />

      {/* BACKGROUND GLOW */}
      <div className="background-glow absolute w-80 h-80 bg-red-700/20 blur-[120px] rounded-full" />

      {/* POPUP FORM */}
      <div
        ref={popupRef}
        className="relative z-10 w-full max-w-md bg-black/80 backdrop-blur-xl border border-red-900/60 rounded-2xl shadow-2xl shadow-red-950/40 p-5 sm:p-8 opacity-0"
      >
        {/* HEADING */}
        <div ref={headingRef} className="text-center mb-5 opacity-0">
          <h1 className="text-2xl sm:text-3xl font-bold">
            Welcome Back
          </h1>
          <p className="text-gray-400 text-sm mt-2">
            Connect with your closest friends
          </p>
        </div>

        {/* TABS */}
        <div className="relative w-full h-14 flex items-center mb-5 border-b border-gray-800">
          <button
            type="button"
            onClick={() => setActiveForm("signin")}
            className={`w-1/2 h-full text-lg font-semibold transition-colors ${
              activeForm === "signin" ? "text-white" : "text-gray-500"
            }`}
          >
            Sign In
          </button>

          <button
            type="button"
            onClick={() => setActiveForm("signup")}
            className={`w-1/2 h-full text-lg font-semibold transition-colors ${
              activeForm === "signup" ? "text-white" : "text-gray-500"
            }`}
          >
            Sign Up
          </button>

          <div
            ref={tabLineRef}
            className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-red-600 shadow-[0_0_12px_rgba(220,38,38,0.9)]"
          />
        </div>

        {/* SIGN UP FORM */}
        <form
          ref={activeForm === "signup" ? formRef : null}
          onSubmit={handleSubmit}
          className={`flex flex-col gap-3 ${
            activeForm === "signup" ? "block" : "hidden"
          }`}
        >
          {[
            ["User Name", "text", "Enter Name"],
            ["Email", "email", "Enter Email"],
            ["Password", "password", "Enter Password"],
            ["Confirm Password", "password", "Confirm Password"],
          ].map(([label, type, placeholder]) => (
            <div key={label} className="flex flex-col gap-2">
              <label className="text-sm font-medium text-white">{label}</label>
              <input
                type={type}
                placeholder={placeholder}
                required
                className={inputClass}
              />
            </div>
          ))}

          <button
            type="submit"
            className="w-full bg-red-700 hover:bg-red-800 active:scale-95 py-3 mt-4 rounded-full text-lg font-semibold transition duration-300 hover:shadow-[0_0_20px_rgba(220,38,38,0.4)]"
          >
            Sign Up
          </button>
        </form>

        {/* SIGN IN FORM */}
        <form
          ref={activeForm === "signin" ? formRef : null}
          onSubmit={handleSubmit}
          className={`flex flex-col gap-3 ${
            activeForm === "signin" ? "block" : "hidden"
          }`}
        >
          {[
            ["User Name", "text", "Enter Name"],
            ["Email", "email", "Enter Email"],
            ["Password", "password", "Enter Password"],
          ].map(([label, type, placeholder]) => (
            <div key={label} className="flex flex-col gap-2">
              <label className="text-sm font-medium text-white">{label}</label>
              <input
                type={type}
                placeholder={placeholder}
                required
                className={inputClass}
              />
            </div>
          ))}

          <button
            type="submit"
            className="w-full bg-red-700 hover:bg-red-800 active:scale-95 py-3 mt-4 rounded-full text-lg font-semibold transition duration-300 hover:shadow-[0_0_20px_rgba(220,38,38,0.4)]"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
