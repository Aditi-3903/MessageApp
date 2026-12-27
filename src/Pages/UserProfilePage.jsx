import React, { useState, useEffect, useRef } from "react";
import { BsFillSendFill } from "react-icons/bs";
import { FaRegHeart, FaPlus } from "react-icons/fa";
import { IoMdShare } from "react-icons/io";
import { IoChevronBack } from "react-icons/io5";
import { MdOutlinePersonOutline } from "react-icons/md";
import { useLocation, useNavigate } from "react-router-dom";
import { FiGrid } from "react-icons/fi";
import gsap from "gsap";

const UserProfilePage = () => {
  const [activeTab, setActiveTab] = useState("grid");
  const location = useLocation();
  const navigate = useNavigate();

  const user = location.state?.user;

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center">
        <h2>No user selected</h2>
        <button onClick={() => navigate("/")}>Go Back</button>
      </div>
    );
  }

  // Refs
  const containerRef = useRef(null);
  const profileRef = useRef(null);
  const postRef = useRef(null);
  const imageRef = useRef(null);
  const followersRef = useRef(null);
  const buttonsRef = useRef(null);
  const postsRef = useRef(null);

  // Initial animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      const isMobile = window.matchMedia("(max-width: 767px)").matches;

      const tl = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      tl.from(containerRef.current, {
        opacity: 0,
        duration: 0.4,
      });

      tl.from(
        profileRef.current,
        {
          opacity: 0,
          x: isMobile ? 0 : -40,
          y: isMobile ? 25 : 0,
          duration: 0.7,
        },
        "-=0.2",
      );

      tl.from(
        imageRef.current,
        {
          scale: 0.7,
          opacity: 0,
          duration: 0.6,
          ease: "back.out(1.7)",
        },
        "-=0.4",
      );

      tl.from(
        followersRef.current.children,
        {
          opacity: 0,
          y: 15,
          stagger: 0.1,
          duration: 0.4,
        },
        "-=0.3",
      );

      tl.fromTo(
        buttonsRef.current.children,
        {
          opacity: 0,
          y: 15,
        },
        {
          opacity: 1,
          y: 0,
          stagger: 0.15,
          duration: 0.5,
          clearProps: "all",
        },
        "-=0.2",
      );

      tl.from(
        postRef.current,
        {
          opacity: 0,
          x: isMobile ? 0 : 40,
          y: isMobile ? 25 : 0,
          duration: 0.7,
        },
        "-=0.3",
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Post animation on tab change
  useEffect(() => {
    if (!postsRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        postsRef.current.children,
        {
          opacity: 0,
          y: 20,
          scale: 0.96,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.45,
          stagger: 0.06,
          ease: "power2.out",
        },
      );
    }, postsRef);

    return () => ctx.revert();
  }, [activeTab]);

  const posts = Array.from({ length: 9 });

  return (
    <div
      ref={containerRef}
      className="min-h-screen w-full bg-black text-black flex justify-center p-3 sm:p-5 md:p-8"
    >
      <div className="userProfileSection w-full max-w-6xl bg-white flex flex-col md:flex-row rounded-xl overflow-hidden">
        {/* PROFILE SECTION */}

        <div
          ref={profileRef}
          className="backBtn w-full md:w-1/2 p-5 sm:p-7 md:p-8 flex flex-col"
        >
          {/* Back Button */}

          <IoChevronBack
            className="text-red-800 text-xl cursor-pointer hover:-translate-x-1 transition-transform"
            onClick={() =>
              navigate("/homepage", {
                state: { selectedUser: user },
              })
            }
          />

          {/* Profile Image */}

          <div className="flex flex-col items-center justify-center mt-5">
            <div
              ref={imageRef}
              className="bg-amber-100 h-32 w-32 md:h-40 md:w-40 rounded-full overflow-hidden"
            >
              <img
                src={user.image}
                alt={user.name}
                className="w-full h-full object-cover"
              />
            </div>

            <h1 className="font-semibold text-xl mt-3">{user.name}</h1>
          </div>

          {/* Followers Section */}

          <div className="w-full mt-6 px-2 sm:px-8">
            <div
              ref={followersRef}
              className="userFollowers h-16 w-full flex items-center justify-center"
            >
              <div className="flex-1 flex items-center justify-center gap-1">
                <MdOutlinePersonOutline className="text-red-800 text-2xl" />
                <h1 className="font-semibold text-lg md:text-xl">16K</h1>
              </div>

              <div className="flex-1 flex items-center justify-center gap-1">
                <FaRegHeart className="text-red-800 text-lg" />
                <h1 className="font-semibold text-lg md:text-xl">16K</h1>
              </div>

              <div className="flex-1 flex items-center justify-center gap-1">
                <IoMdShare className="text-red-800 text-xl" />
                <h1 className="font-semibold text-lg md:text-xl">16K</h1>
              </div>
            </div>
          </div>

          {/* User Information */}

          <div className="userInfo w-full mt-4 px-2 sm:px-8 text-center md:text-justify">
            <p className="text-sm md:text-base leading-relaxed text-gray-700">
              I’m a designer who collects old postcards and takes the scenic
              route whenever I can. On weekends, I’m usually testing a new bread
              recipe or looking for a good used bookstore.
            </p>
          </div>

          {/* Follow & Message Buttons */}

          <div
            ref={buttonsRef}
            className="buttons relative z-10 w-full mt-6 mb-6 flex justify-center items-center px-2 sm:px-8 gap-3 opacity-100"
          >
            <button className="bg-red-800 px-3 py-3 text-white flex justify-center items-center gap-2 flex-1 rounded-lg text-base md:text-lg transition-all duration-300 hover:scale-105 hover:-translate-y-1 hover:bg-red-900 active:scale-95 cursor-pointer">
              Follow <FaPlus />
            </button>

            <button className="bg-red-800 px-3 py-3 text-white flex justify-center items-center gap-2 flex-1 rounded-lg text-base md:text-lg transition-all duration-300 hover:scale-105 hover:-translate-y-1 hover:bg-red-900 active:scale-95 cursor-pointer">
              Message <BsFillSendFill />
            </button>
          </div>
        </div>

        {/* USER POST SECTION */}

        <div
          ref={postRef}
          className="userPostSection w-full md:w-1/2 bg-white md:border-l-2 border-red-800"
        >
          {/* Tabs */}

          <div className="bg-pink-100 w-full h-16 flex items-center justify-center px-5">
            <button
              aria-selected={activeTab === "grid"}
              onClick={() => setActiveTab("grid")}
              className="h-full w-1/2 text-2xl text-red-800 flex justify-center items-center aria-selected:border-b-4 aria-selected:border-b-red-700 cursor-pointer transition-colors duration-300"
            >
              <FiGrid />
            </button>

            <button
              aria-selected={activeTab === "likes"}
              onClick={() => setActiveTab("likes")}
              className="h-full w-1/2 text-2xl text-red-800 flex justify-center items-center aria-selected:border-b-4 aria-selected:border-b-red-700 cursor-pointer transition-colors duration-300"
            >
              <FaRegHeart />
            </button>
          </div>

          {/* Grid Posts */}

          <div
            ref={activeTab === "grid" ? postsRef : null}
            className={
              activeTab === "grid" ? "grid grid-cols-3 gap-2 p-3" : "hidden"
            }
          >
            {posts.map((_, index) => (
              <div
                key={index}
                className="w-full aspect-square bg-amber-100 rounded-xl transition-all duration-300 hover:scale-[1.03] hover:shadow-lg cursor-pointer"
              />
            ))}
          </div>

          {/* Liked Posts */}

          <div
            ref={activeTab === "likes" ? postsRef : null}
            className={
              activeTab === "likes" ? "grid grid-cols-3 gap-2 p-3" : "hidden"
            }
          >
            {posts.map((_, index) => (
              <div
                key={index}
                className="w-full aspect-square bg-pink-200 rounded-xl transition-all duration-300 hover:scale-[1.03] hover:shadow-lg cursor-pointer"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfilePage;
