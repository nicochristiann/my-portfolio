import React from "react";
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";

const Socials = () => {
  const socialStyle =
    "p-2 rounded-lg bg-[rgba(93,42,103,0.4)] transition-colors duration-200 hover:bg-[rgba(93,42,103,0.6)]";
  return (
    <section className="mt-3">
      <div className="flex gap-4">
        <a href="https://github.com/nicochristiann" className={socialStyle}>
          <FaGithub size={40} />
        </a>
        <a
          href="https://www.linkedin.com/in/nico-christian-64743a2a9/"
          className={socialStyle}
        >
          <FaLinkedin size={40} />
        </a>
        <a
          href="https://www.instagram.com/nicoo.christiann?igsh=MTFrOG90cDY4bmV3"
          className={socialStyle}
        >
          <FaInstagram size={40} />
        </a>
      </div>
    </section>
  );
};

export default Socials;
