import React from "react";

const ProjectCard = ({ image, logo, description, year, githubLink }) => {
  return (
    <div className="flex flex-col gap-4">
      <div className="relative flex w-full h-full justify-center items-center">
        <a href={githubLink}>
          <div className="group relative flex w-full h-full justify-center items-center rounded-md">
            <img src={image} alt="image.png" className="" />
            <div className="absolute rounded-md w-full h-full backdrop-blur-[4px] transition duration-300 group-hover:backdrop-blur-none"></div>
            <img src={logo} alt="logo.png" className="absolute w-[60%]" />
          </div>
        </a>
      </div>
      <div className="text-justify text-lg xl:text-xl">{description}</div>
      <div className="text-left text-lg xl:text-xl">
        Year Accomplished: {year}
      </div>
    </div>
  );
};

export default ProjectCard;
