import { IoChevronBack } from "react-icons/io5";
import { IoMdShare } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { BsPlusCircleFill } from "react-icons/bs";
import { MdOutlinePersonOutline } from "react-icons/md";
import { FaRegHeart } from "react-icons/fa";
import { LuEye } from "react-icons/lu";
import { useState, useEffect, useRef } from "react";
import gsap from "gsap";

const ProfilePage = () => {
  const [active, setActive] = useState("posts");
  const navigate = useNavigate();

  const pageRef = useRef(null);
  const headerRef = useRef(null);
  const profileRef = useRef(null);
  const followersRef = useRef(null);
  const contentRef = useRef(null);

  // Sample post data
  const posts = [
    {
      id: 1,
     
      caption: "Exploring beautiful places and capturing little moments.",
      image:
        "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1000",
      views: "12.5K",
      likes: "2.4K",
    },
    {
      id: 2,
      
      caption: "Nature always has something beautiful to offer.",
      image:
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1000",
      views: "8.2K",
      likes: "1.8K",
    },
    {
      id: 3,
     
      caption: "A little adventure makes every day special.",
      image:
        "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1000",
      views: "15K",
      likes: "3.2K",
    },
  ];

  const contacts = Array.from({ length: 4 });

  // Initial animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      tl.from(headerRef.current, {
        opacity: 0,
        y: -25,
        duration: 0.6,
      })
        .from(
          profileRef.current,
          {
            opacity: 0,
            y: 25,
            duration: 0.6,
          },
          "-=0.2"
        )
        .from(
          followersRef.current.children,
          {
            opacity: 0,
            y: 15,
            stagger: 0.1,
            duration: 0.4,
          },
          "-=0.3"
        );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  // Tab animation
  useEffect(() => {
    if (!contentRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".tab-item",
        {
          opacity: 0,
          y: 20,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.12,
          ease: "power2.out",
        }
      );
    }, contentRef);

    return () => ctx.revert();
  }, [active]);

  return (
    <div
      ref={pageRef}
      className="min-h-screen w-full bg-black text-black flex justify-center p-3 sm:p-5 md:p-8"
    >
      <div className="ProfileSection w-full max-w-6xl bg-white rounded-xl overflow-hidden">

        {/* HEADER */}

        <div
          ref={headerRef}
          className="header h-36 sm:h-48 md:h-60 w-full relative"
        >
          <IoChevronBack
            className="text-white text-2xl cursor-pointer absolute top-5 left-5 z-20 hover:-translate-x-1 transition-transform"
            onClick={() => navigate("/homepage")}
          />

          <img
            src="https://images.unsplash.com/photo-1733395445474-04c4d258d59f?q=80&w=1170&auto=format&fit=crop"
            alt="Cover"
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-black/10" />
        </div>

        {/* PROFILE AND FOLLOWERS */}

        <div className="upperHeroSection bg-white w-full">

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between p-4 sm:p-6 gap-5">

            {/* PROFILE SECTION */}

            <div
              ref={profileRef}
              className="flex flex-row items-center gap-3 sm:gap-5 w-full lg:w-[60%]"
            >

              {/* PROFILE PHOTO */}

              <div className="relative shrink-0 -mt-14 sm:-mt-16 z-10">

                <div className="photo h-24 w-24 sm:h-36 sm:w-36 md:h-40 md:w-40 rounded-2xl p-2 bg-radial-[at_25%_25%] from-red-800 to-black to-100% overflow-hidden shadow-lg">

                  <img
                    src="https://images.unsplash.com/photo-1782233941595-5cc1ef5275d3?q=80&w=725&auto=format&fit=crop"
                    alt="Profile"
                    className="object-cover h-full w-full rounded-xl"
                  />

                </div>

                <BsPlusCircleFill className="absolute bottom-2 -right-2 text-red-800 bg-white h-6 w-6 sm:h-7 sm:w-7 rounded-full cursor-pointer hover:scale-110 transition-transform" />

              </div>

              {/* USER INFO */}

              <div className="info flex flex-col items-start text-left flex-1 min-w-0">

                <h1 className="text-lg sm:text-2xl font-semibold">
                  Jack Martin
                </h1>

                <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-relaxed">
                  Traveller, Trader and Passion for Photography
                </p>

                <button className="px-4 sm:px-5 py-1.5 sm:py-2 bg-red-800 rounded-lg text-white text-xs sm:text-sm mt-2 cursor-pointer hover:bg-red-900 hover:-translate-y-1 transition-all duration-300">
                  Edit Bio
                </button>

              </div>

            </div>

            {/* FOLLOWERS */}

            <div
              ref={followersRef}
              className="followers w-full lg:w-[38%] flex items-center justify-center gap-2"
            >

              <div className="h-20 sm:h-24 flex-1 bg-pink-100 rounded-2xl flex flex-col items-center justify-center">
                <MdOutlinePersonOutline className="text-red-800 text-2xl" />
                <h1 className="font-semibold text-xl sm:text-2xl">16K</h1>
                <p className="text-xs text-gray-600">Followers</p>
              </div>

              <div className="h-20 sm:h-24 flex-1 bg-pink-100 rounded-2xl flex flex-col items-center justify-center">
                <FaRegHeart className="text-red-800 text-xl" />
                <h1 className="font-semibold text-xl sm:text-2xl">16K</h1>
                <p className="text-xs text-gray-600">Likes</p>
              </div>

              <div className="h-20 sm:h-24 flex-1 bg-pink-100 rounded-2xl flex flex-col items-center justify-center">
                <IoMdShare className="text-red-800 text-2xl" />
                <h1 className="font-semibold text-xl sm:text-2xl">16K</h1>
                <p className="text-xs text-gray-600">Shares</p>
              </div>

            </div>

          </div>

          {/* TABS */}

          <div className="tabs h-12 w-full mt-2 px-4 sm:px-6 flex items-center gap-6 border-b border-gray-200">

            <button
              aria-selected={active === "posts"}
              onClick={() => setActive("posts")}
              className="h-full px-5 text-sm sm:text-base font-medium cursor-pointer aria-selected:border-b-3 aria-selected:border-red-800 aria-selected:text-red-800 text-gray-500 transition-colors"
            >
              Posts
            </button>

            <button
              aria-selected={active === "contacts"}
              onClick={() => setActive("contacts")}
              className="h-full px-5 text-sm sm:text-base font-medium cursor-pointer aria-selected:border-b-3 aria-selected:border-red-800 aria-selected:text-red-800 text-gray-500 transition-colors"
            >
              Contacts
            </button>

          </div>

          {/* CONTENT */}

          <div ref={contentRef} className="min-h-60">

            {/* POSTS */}

            {active === "posts" && (

              <div className="lowerHeroSection p-3 sm:p-5 flex flex-col gap-5">

                {posts.map((post) => (

                  <div
                    key={post.id}
                    className="tab-item w-full flex flex-col sm:flex-row gap-3 sm:gap-5 p-3 rounded-xl border border-gray-100 hover:shadow-md transition-shadow duration-300"
                  >

                    {/* POST IMAGE */}

                    <div className="w-full sm:w-2/5 h-52 sm:h-48 md:h-56 overflow-hidden rounded-xl shrink-0">

                      <img
                        src={post.image}
                        alt="Post"
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />

                    </div>

                    {/* POST INFORMATION */}

                    <div className="flex flex-col justify-between flex-1 py-1">

                      <div>

                       

                        <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                          {post.caption}
                        </p>

                      </div>

                      {/* VIEWS AND LIKES */}

                      <div className="flex items-center gap-6 mt-5 sm:mt-0 pt-3 border-t border-gray-100">

                        <div className="flex items-center gap-2 text-gray-600">
                          <LuEye className="text-red-800 text-lg" />
                          <span className="text-sm">{post.views} Views</span>
                        </div>

                        <div className="flex items-center gap-2 text-gray-600">
                          <FaRegHeart className="text-red-800 text-lg" />
                          <span className="text-sm">{post.likes} Likes</span>
                        </div>

                      </div>

                    </div>

                  </div>

                ))}

              </div>

            )}

            {/* CONTACTS */}

            {active === "contacts" && (

              <div className="lowerHeroSection p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">

                {contacts.map((_, index) => (

                  <div
                    key={index}
                    className="tab-item min-h-20 w-full flex items-center gap-4 p-3 border-b border-gray-200 rounded-xl hover:bg-pink-50 transition-colors cursor-pointer"
                  >

                    <div className="h-12 w-12 shrink-0 rounded-full overflow-hidden">

                      <img
                        src="https://images.unsplash.com/photo-1668293750324-bd77c1f08ca9?q=80&w=627&auto=format&fit=crop"
                        alt="Contact"
                        className="h-full w-full object-cover"
                      />

                    </div>

                    <div>
                      <h1 className="font-medium text-sm sm:text-base">
                        John Duo
                      </h1>

                      <p className="text-xs text-gray-500">
                        Contact {index + 1}
                      </p>
                    </div>

                  </div>

                ))}

              </div>

            )}

          </div>

        </div>

      </div>

    </div>
  );
};

export default ProfilePage;

