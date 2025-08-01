import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import ProjectCard from "./ProjectCard";
import jetflix from "../assets/jetflix.png";
import jetflixLogo from "../assets/jetflixLogo.png";
import ikeafood from "../assets/ikeafood.png";
import ikeafoodLogo from "../assets/ikeafood_logo.png";

const Projects = () => {
  return (
    <section className="content-p">
      <div className="flex justify-between items-baseline">
        <h1 className="text-2xl md:text-4xl lg:text-6xl">
          Projects<span class="text-[#5D2A67] text-4xl">.</span>
        </h1>
        <div className="flex items-center gap-2 text-sm md:text-lg lg:text-2xl">
          <a
            href="https://github.com/nicochristiann"
            className="underline transition-colors duration-100 hover:text-[#5D2A67]"
          >
            See All Projects
          </a>
          <FaArrowRightLong className="sm:block hidden" />
        </div>
      </div>
      <div className="my-10 items-baseline grid grid-cols-1 lg:grid-cols-2 w-full h-full gap-10">
        <ProjectCard
          image={jetflix}
          logo={jetflixLogo}
          description="JETFLIX is a streaming company that has been developed and explored with all new movies. JETFLIX provides all movies in a practical way and can be opened wherever the customer wants. JETFLIX allowed customer to watch movie of their choice without any subscription."
          year="March 2023"
          githubLink="https://github.com/nicochristiann/Jetflix"
        />
        <ProjectCard
          image={ikeafood}
          logo={ikeafoodLogo}
          description="IKEAFood is a convenient web application that allows customers to easily order their favorite meals from IKEA. Customer can select the nearest store, browse the menu, and place an order for pickup, streamlining their dining experience at IKEA."
          year="May 2023"
          githubLink="https://github.com/nicochristiann/IKEA-Food"
        />
      </div>
    </section>
  );
};

export default Projects;
