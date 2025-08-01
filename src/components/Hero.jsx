import React from "react";
import Typewriter from "typewriter-effect";
import Socials from "./Socials";

const Hero = () => {
  return (
    <>
      <section className="content-p pt-40 pb-10">
        <div className="flex flex-col gap-3 md:gap-5 lg:gap-7">
          <div className="flex flex-col gap-2 md:gap-3 lg:gap-5">
            <h1 className="text-4xl md:text-6xl lg:text-8xl purple-text">
              <Typewriter
                options={{
                  strings: [
                    "Hello,",
                    "Hola,",
                    "你好,",
                    "안녕하세요,",
                    "こんにちは,",
                    "สวัสดี,",
                  ],
                  autoStart: true,
                  loop: true,
                }}
              />
            </h1>
            <h1 className="text-2xl md:text-4xl lg:text-6xl text-white">
              I'm Nico Christian
            </h1>
          </div>
          <div className="text-xl max-w-[400px] md:max-w-[500px] lg:max-w-[700px] leading-[150%]">
            <p>
              I am a passionate software developer skilled in both front-end and
              back-end technologies, using various languages to create
              innovative web applications.
            </p>
          </div>
        </div>
        <Socials />
      </section>
    </>
  );
};

export default Hero;
