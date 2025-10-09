//

import { useState } from "react";
import { Link, useNavigate } from "react-router";
import ProfileInfoCard from "../components/Cards/ProfileInfoCard";
import Modal from "../components/Model";
import useUserContext from "../hooks/useUserContext";
import Login from "./Auth/Login";
import Signup from "./Auth/Signup";

const features = [
  {
    title: "Easy Editing",
    description:
      "Update your resume sections with live preview and instant formatting.",
  },
  {
    title: "Beautiful Templates",
    description:
      "Choose from modern, professional templates that are easy to customize.",
  },
  {
    title: "One-Click Export",
    description:
      "Download your resume instantly as a high-quality PDF with one click.",
  },
];

export default function LandingPage() {
  const navigate = useNavigate();

  const { user } = useUserContext();

  const [openAuthModel, setOpenAuthModel] = useState(false);
  const [currentPage, setCurrentPage] = useState("login");

  const handleCTA = () => {
    if (!user) setOpenAuthModel(true);
    else navigate("/dashboard");
  };

  return (
    <div className="w-full min-h-screen bg-white ">
      <div className="container mx-auto px-4 py-6">
        {/* Header */}
        <header className="flex justify-between items-center mb-16">
          <Link to={"/"}>
            <h3 className="text-xl font-bold cursor-pointer">Resume Builder</h3>
          </Link>

          {user ? (
            <ProfileInfoCard />
          ) : (
            <button
              className="bg-purple-100 text-sm font-semibold text-black px-7 py-2.5 rounded-lg hover:bg-gray-800 hover:text-white transition-colors"
              onClick={() => setOpenAuthModel(true)}
            >
              Login / Sign Up
            </button>
          )}
        </header>

        {/* Hero Content */}
        <div className="flex flex-col md:flex-row items-center">
          <div className="w-full md:w-1/2 pr-4 mb-8 md:mb-0">
            <h1 className="text-5xl font-bold mb-4 leading-tight">
              Build Your{" "}
              <span className="text-transparent bg-clip-text bg-[radial-gradient(circle,_#7182ff_0%,_#3cff52_100%)] bg-[length:200%_200%] animate-text-shine">
                Resume Effortlessly
              </span>
            </h1>
            <p className="text-lg text-gray-700 mb-8">
              Craft a standout resume in minutes with our smart intuitive resume
              builder
            </p>
            <button
              className="bg-black text-sm font-semibold text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition-colors"
              onClick={handleCTA}
            >
              Get Started
            </button>
          </div>

          <div className="w-full md:w-1/2">
            <img
              src="https://i.ibb.co.com/Cpmck54V/hero-cv.webp"
              alt="Hero Image"
              className="w-full rounded-lg border border-purple-400"
            />
          </div>
        </div>

        {/* Features Section */}
        <section className="mt-12 ">
          <h2 className="text-2xl font-bold text-center mb-12">
            Features That Make You Shine
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map(({ title, description }, i) => (
              <div
                key={i}
                className="bg-gray-100/80 p-6 rounded-xl shadow-sm hover:shadow-md transition cursor-default"
              >
                <h3 className="text-lg font-semibold mb-3">{title}</h3>
                <p className="text-gray-600">{description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="bg-gray-100/80 p-5 mt-5">
        <p className="text-secondary text-center">Made with ... Happy Coding</p>
      </div>

      <Modal
        isOpen={openAuthModel}
        onClose={() => {
          setOpenAuthModel(false);
          setCurrentPage("login");
        }}
        hideHeader
      >
        <div className="">
          {currentPage === "login" && <Login setCurrentPage={setCurrentPage} />}
          {currentPage === "signup" && (
            <Signup setCurrentPage={setCurrentPage} />
          )}
        </div>
      </Modal>
    </div>
  );
}
