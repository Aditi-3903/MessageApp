import React, { useState } from "react";
import front from "../assets/front img.jpg";
import { useNavigate, useLocation } from "react-router-dom";
import { RiChatSmile3Line } from "react-icons/ri";
import { GrGroup } from "react-icons/gr";
import { IoMdContacts } from "react-icons/io";
import { ImAttachment } from "react-icons/im";
import { BsFillSendFill } from "react-icons/bs";
import { IoChevronBack } from "react-icons/io5";

const HomePage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [activeChat, setActiveChat] = useState(
    location.state?.selectedUser?.name || null,
  );
  const [message, setMessage] = useState("");

  const contacts = [
    {
      name: "John Duo",
      image:
        "https://images.unsplash.com/photo-1668293750324-bd77c1f08ca9?q=80&w=627&auto=format&fit=crop",
    },
    {
      name: "Andrew James",
      image:
        "https://images.unsplash.com/photo-1692553417851-42271c994b50?q=80&w=1170&auto=format&fit=crop",
    },
    {
      name: "James Clear",
      image:
        "https://plus.unsplash.com/premium_photo-1738449261730-2bc6a8ab40b5?q=80&w=1332&auto=format&fit=crop",
    },
    {
      name: "Johnson",
      image:
        "https://images.unsplash.com/photo-1486326658981-ed68abe5868e?q=80&w=735&auto=format&fit=crop",
    },
    {
      name: "Himalayas",
      image:
        "https://plus.unsplash.com/premium_photo-1720530461586-ce03db2e3e8b?q=80&w=715&auto=format&fit=crop",
    },
    {
      name: "Mickel",
      image:
        "https://images.unsplash.com/photo-1708960184158-9336ef6c786a?q=80&w=735&auto=format&fit=crop",
    },
    {
      name: "KitKat",
      image:
        "https://images.unsplash.com/photo-1743964451755-c4a8641a795d?q=80&w=1023&auto=format&fit=crop",
    },
  ];

  const [messages, setMessages] = useState([]);

  const sendMessage = () => {
    if (!message.trim()) return;

    setMessages([...messages, message]);
    setMessage("");
  };

  const selectedContact = contacts.find(
    (contact) => contact.name === activeChat,
  );

  return (
    <div className="min-h-screen w-full bg-black text-white flex justify-center items-center p-0 sm:p-4">
      <div className="homeSection w-full lg:w-[90%] xl:w-4/5 h-dvh sm:h-[90vh] min-h-125 flex flex-col overflow-hidden rounded-none sm:rounded-xl">
        {/* HEADER */}
        <header
          className={`
    homeHeader bg-red-700 min-h-20 sm:min-h-24
    w-full justify-between items-center px-3 sm:px-6 gap-3 shrink-0
    ${activeChat ? "hidden sm:flex" : "flex"}
  `}
        >
          <div className="flex items-center gap-3 sm:gap-8 flex-1 min-w-0">
            <img
              src={front}
              alt="Logo"
              className="h-10 w-10 sm:h-12 sm:w-12 object-cover rounded-full shrink-0"
            />

            <input
              type="search"
              placeholder="Search"
              className="homeSearchInput h-10 sm:h-12 w-full max-w-lg rounded-xl py-2 px-3 sm:px-6 outline-none bg-white text-gray-700 text-sm sm:text-base"
            />
          </div>

          <div
            className="h-10 w-10 sm:h-12 sm:w-12 rounded-full overflow-hidden cursor-pointer shrink-0"
            onClick={() => navigate("/profilepage")}
          >
            <img
              src="https://images.unsplash.com/photo-1782233941595-5cc1ef5275d3?q=80&w=725&auto=format&fit=crop"
              alt="Profile"
              className="h-full w-full object-cover"
            />
          </div>
        </header>

        {/* MAIN SECTION */}
        <main className="homeHeroSection flex flex-1 min-h-0 flex-col sm:flex-row bg-red-100">
          {/* BOTTOM NAVIGATION / DESKTOP SIDEBAR */}

          <aside
            className={`
    bg-red-800 text-white
    w-full h-16 shrink-0
    flex flex-row items-center justify-around
    sm:w-20 sm:h-full sm:flex-col sm:justify-start
    sm:py-5 sm:gap-10
    order-last sm:order-0
    ${activeChat ? "hidden sm:flex" : "flex"}
  `}
          >
            <div className="flex flex-col items-center justify-center gap-1 cursor-pointer text-xs sm:text-sm">
              <RiChatSmile3Line className="text-xl sm:text-2xl" />
              <span>Chats</span>
            </div>

            <div className="flex flex-col items-center justify-center gap-1 cursor-pointer text-xs sm:text-sm">
              <IoMdContacts className="text-xl sm:text-2xl" />
              <span>Family</span>
            </div>

            <div className="flex flex-col items-center justify-center gap-1 cursor-pointer text-xs sm:text-sm">
              <GrGroup className="text-xl sm:text-2xl" />
              <span>Groups</span>
            </div>
          </aside>

          {/* CONTACT LIST */}
          <section
            className={`
    bg-red-100 text-black
    w-full sm:w-64 md:w-72 lg:w-80
    flex-1 sm:flex-none
    overflow-y-auto
    ${activeChat ? "hidden sm:block" : "block"}
  `}
          >
            {contacts.map((contact) => (
              <div
                key={contact.name}
                onClick={() => setActiveChat(contact.name)}
                className={`
                  bg-white flex items-center gap-3 sm:gap-4
                  px-3 sm:px-5 py-4 cursor-pointer
                  border-b border-gray-100
                  hover:bg-red-50 transition
                  ${activeChat === contact.name ? "bg-red-50" : ""}
                `}
              >
                <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full overflow-hidden shrink-0">
                  <img
                    src={contact.image}
                    alt={contact.name}
                    className="h-full w-full object-cover"
                  />
                </div>

                <h1 className="text-sm sm:text-base font-medium truncate">
                  {contact.name}
                </h1>
              </div>
            ))}
          </section>

          {/* CHAT WINDOW */}
          <section
            className={`
               flex-1 min-w-0 min-h-0 bg-red-100 text-black
    flex flex-col border-l-2 border-red-700
    ${activeChat ? "flex" : "hidden sm:flex"}
            `}
          >
            {/* CHAT HEADER */}
            <div className="h-16 sm:h-20 w-full bg-white flex items-center justify-between px-3 sm:px-6 shrink-0">
              {selectedContact ? (
                <div className="flex items-center gap-3 min-w-0">
                  <IoChevronBack
                    className="text-red-900 text-xl cursor-pointer sm:hidden shrink-0"
                    onClick={() => setActiveChat(null)}
                  />

                  <div
                    className="flex items-center gap-3 min-w-0 cursor-pointer"
                    onClick={() =>
                      navigate("/userprofile", {
                        state: {
                          user: selectedContact,
                          from: "home",
                        },
                      })
                    }
                  >
                    <div className="h-10 w-10 rounded-full overflow-hidden shrink-0">
                      <img
                        src={selectedContact.image}
                        alt={selectedContact.name}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <h1 className="text-sm sm:text-lg font-medium truncate">
                      {selectedContact.name}
                    </h1>
                  </div>
                </div>
              ) : (
                <h1 className="text-sm sm:text-lg font-medium text-gray-500">
                  Select a chat
                </h1>
              )}

              <ImAttachment className="text-red-900 cursor-pointer shrink-0" />
            </div>

            {/* MESSAGE AREA */}
            <div className="message flex-1 min-h-0 w-full flex flex-col gap-3 p-3 sm:p-5 overflow-y-auto">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className="self-end bg-red-700 text-white rounded-xl rounded-br-none px-4 py-2 max-w-[85%] wrap-break text-sm sm:text-base"
                >
                  {msg}
                </div>
              ))}
            </div>

            {/* MESSAGE INPUT */}
            <div className="w-full px-3 sm:px-5 py-3 shrink-0">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Type a message..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") sendMessage();
                  }}
                  className="
        w-full
        bg-white
        text-black
        py-3 sm:py-4
        pl-4
        pr-14
        rounded-full
        outline-none
        text-sm sm:text-base
        shadow-sm
      "
                />

                <button
                  onClick={sendMessage}
                  disabled={!message.trim() || !activeChat}
                  className="
        absolute
        right-3
        top-1/2
        -translate-y-1/2
        text-red-800
        p-2
        disabled:opacity-40
      "
                >
                  <BsFillSendFill className="text-xl cursor-pointer" />
                </button>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default HomePage;
