import React from "react";
import Logo from "../assets/nc_logo.png";
import CV from "../assets/CV_Nico Christian.pdf";

const Navbar = () => {
  return (
    <>
      <nav class="content-p py-10 flex">
        <div className="flex items-center justify-between w-full">
          <img src={Logo} alt="logo.png" width={75} height={75} />
          <div className="">
            <a
              href={CV}
              className="text-white text-[14px] md:text-[18px] lg:text-[24px] bg-[rgba(192,117,207,0.2)] backdrop-blur-[5px] px-[17px] md:px-[25px] py-[10px] md:py-[15px] rounded-[13px] border-[1px] border-solid border-[#C075CF] transition-all duration-300 hover:bg-[rgba(253,153,255,0.3)] hover:box-shadow-[0_0_30px_1px_rgba(192,117,207,0.8)]"
              download
            >
              Download CV
            </a>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
