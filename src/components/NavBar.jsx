import helpIcon from "/icons8-help-50.png";
import planeIcon from "/plane.png";
import "../App.css";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className=" bg-white relative">
      <div className="flex justify-between inline-[90%] mx-auto py-10">
        <h1 className="text-[#009688] text-2xl font-bold">
          <Link to="/">SkyPlan</Link>
        </h1>

        <span className="block md:hidden">
          {isOpen && (
            <img
              src="/hamburgerClose.png"
              alt=""
              onClick={() => setIsOpen((open) => !open)}
              className="w-6 h-6 cursor-pointer"
            />
          )}
          {!isOpen && (
            <img
              src="/hamburgerOpen.png"
              alt=""
              onClick={() => setIsOpen((open) => !open)}
              className="w-7 h-7 cursor-pointer"
            />
          )}
        </span>
        {isOpen && (
          <div className="absolute right-0 left-0 -bottom-full rounded-sm bg-white text-[#009688] font-semibold text-[1.25rem] shadow-[4px_4px_4px_rgba(0,0,0,0.3)] text-center z-10 m-0 p-0 box-s md:hidden">
            <ul className="">
              <li className="items-center p-4 border-t border-[#cccdcc] text-black">
                <Link to="/help">Help</Link>
              </li>
              <li className=" items-center p-4 mbs border-t border-[#cccdcc] text-black">
                <Link to="/trips">My Trips</Link>
              </li>
            </ul>
            {/* <div className="flex flex-col gap-10 p-4">
              <button className="px-5 py-1.5 border border-black rounded-sm max-w-[60%] mx-auto">
                Sign Up
              </button>
              <button className=" text-white bg-black px-5 py-1.5 border border-black rounded-sm mx-auto">
                Log In
              </button>
            </div> */}
          </div>
        )}

        <div className={`hidden md:flex gap-16 items-center `}>
          <ul className="flex gap-5 ">
            <li className="flex gap-3 items-center text-black">
              <img src={helpIcon} alt="Help Icon" className="icon" />
              <Link to="/help">Help</Link>
            </li>
            <li className="flex gap-3 items-center text-black">
              <img src={planeIcon} alt="Plane Icon" className="icon" />
              <Link to="/trips">My Trips</Link>
            </li>
          </ul>
          {/* <div className="flex gap-5">
            <button className="px-5 py-1.5 border border-black rounded-sm">
              Sign Up
            </button>
            <button className=" text-white bg-black px-5 py-1.5 border border-black rounded-sm">
              Log In
            </button>
          </div> */}
        </div>
      </div>
    </nav>
  );
}
