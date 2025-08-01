import React from "react";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";
import { AutoScroll } from "@splidejs/splide-extension-auto-scroll";
import mysqlLogo from "../assets/MySQL.png";
import pythonLogo from "../assets/python_2.png";
import htmlLogo from "../assets/html_2.png";
import jsLogo from "../assets/js_2.png";
import javaLogo from "../assets/java_2.png";
import cssLogo from "../assets/css_2.png";
import reactLogo from "../assets/react_2.png";
import nextLogo from "../assets/nextjs_logo.png";
import cLogo from "../assets/c_2.png";
import tailwindLogo from "../assets/tailwind_logo.png";

const Slider = () => {
  return (
    <section className="py-20">
      <div className="flex w-full h-30 sm:h-40 lg:h-50 bg-[rgba(255,255,255,0.2)] items-center [mask-image:linear-gradient(to_right,_transparent,_#000_10%,_#000_90%,_transparent)]">
        <Splide
          options={{
            type: "loop",
            perPage: 6,
            gap: "3rem",
            arrows: false,
            pagination: false,
            autoScroll: {
              speed: -1.2,
            },
            breakpoints: {
              768: {
                perPage: 5,
              },
              400: {
                perPage: 3,
              },
            },
          }}
          extensions={{ AutoScroll }}
          className="flex items-center justify-center w-full h-full"
        >
          <SplideSlide>
            <div className="flex w-18 sm:w-30 lg:w-50 h-full items-center justify-center">
              <img src={mysqlLogo} alt="MySQL Logo" />
            </div>
          </SplideSlide>
          <SplideSlide>
            <div className="flex w-13 sm:w-20 lg:w-30 h-full items-center justify-center">
              <img src={pythonLogo} alt="Python Logo" />
            </div>
          </SplideSlide>
          <SplideSlide>
            <div className="flex w-13 sm:w-20 lg:w-30 h-full items-center justify-center">
              <img src={htmlLogo} alt="HTML Logo" />
            </div>
          </SplideSlide>
          <SplideSlide>
            <div className="flex w-15 sm:w-28 lg:w-40 h-full items-center justify-center">
              <img src={nextLogo} alt="Next Logo" />
            </div>
          </SplideSlide>
          <SplideSlide>
            <div className="flex w-13 sm:w-20 lg:w-30 h-full items-center justify-center">
              <img src={cssLogo} alt="CSS Logo" />
            </div>
          </SplideSlide>
          <SplideSlide>
            <div className="flex w-10 sm:w-18 lg:w-25 h-full items-center justify-center">
              <img src={jsLogo} alt="Javascript Logo" />
            </div>
          </SplideSlide>
          <SplideSlide>
            <div className="flex w-10 sm:w-18 lg:w-25 h-full items-center justify-center">
              <img src={cLogo} alt="C Logo" />
            </div>
          </SplideSlide>
          <SplideSlide>
            <div className="flex w-10 sm:w-18 lg:w-25 h-full items-center justify-center">
              <img src={tailwindLogo} alt="Tailwind Logo" />
            </div>
          </SplideSlide>
          <SplideSlide>
            <div className="flex w-10 sm:w-12 lg:w-18 h-full items-center justify-center">
              <img src={javaLogo} alt="Java Logo" />
            </div>
          </SplideSlide>
          <SplideSlide>
            <div className="flex w-13 sm:w-20 lg:w-30 h-full items-center justify-center">
              <img src={reactLogo} alt="React Logo" />
            </div>
          </SplideSlide>
        </Splide>
      </div>
    </section>
  );
};

export default Slider;
