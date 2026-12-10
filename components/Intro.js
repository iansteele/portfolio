import React from "react";
import Image from "next/image";

function Intro() {
  return (
    <div className="relative z-0 flex flex-col items-center w-full max-w-screen-xl gap-4 min-h-[50dvh] dot-grid-overlay bg-texture lg:gap-16 text-brand-tertiary">
      <div className="relative z-20 flex flex-col justify-center flex-grow w-full min-w-0 col-span-2 mr-auto slide-in-bottom">
        <div className="relative">
          <span className="fixed w-10/12 max-w-7xl h-auto transform -translate-x-1/2 -translate-y-1/2 rounded-full opacity-10 aspect-square -z-10 left-1/2 top-1/2 bg-brand-secondary blur-[160px]" />
          <Image
            className="z-10 block max-w-sm w-3/4 mx-auto hue-rotate-[80deg]"
            src={"/img/hero4.png"}
            alt="A teacher presenting a lesson to their classroom in an third-party app with screenshots of the ILClassroom course material."
            width={600}
            height={600}
          />
        </div>
        <div className="mt-10 text-center fade-in">
          <h1 className="text-4xl text-shadow xl:text-6xl xl:leading-[1.2] text-brand-tertiary">
            Minding the gap between design & dev
          </h1>

          <p className="mt-6 mb-0 font-normal xl:mt-10 md:text-2xl">
            Designer with 14+ years of experience crafting B2B software.
          </p>
          <p className="mt-2 xl:mt-4 md:text-2xl text-brand-tertiary-mute">
            I love building{" "}
            <a
              href="/projects/BackpackUI"
              className="relative py-1 transition-colors duration-500 group hover:text-brand-tertiary focus-visible:text-brand-tertiary"
            >
              design systems
              <span className="absolute bottom-0 left-0 w-0 h-1 transition-all duration-500 ease-in-out rounded-full bg-brand-secondary group-hover:w-full"></span>
            </a>
            ,{" "}
            <a
              href="https://www.github.com/iansteele"
              className="relative py-1 transition-colors duration-500 whitespace-nowrap group hover:text-brand-tertiary focus-visible:text-brand-tertiary"
            >
              <span className="absolute bottom-0 left-0 w-0 h-1 transition-all duration-500 ease-in-out rounded-full bg-brand-secondary group-hover:w-full"></span>
              front-end development
            </a>{" "}
            and{" "}
            <a
              href="/projects/Illustration"
              className="relative py-1 transition-colors duration-500 group hover:text-brand-tertiary focus-visible:text-brand-tertiary"
            >
              illustration
              <span className="absolute bottom-0 left-0 w-0 h-1 transition-all duration-500 ease-in-out rounded-full bg-brand-secondary group-hover:w-full"></span>
            </a>
            .
          </p>
          <a
            href="#projects"
            className="flex items-center gap-4 py-2 pl-6 pr-4 mx-auto mt-10 rounded-full xl:py-4 bg-brand-secondary max-w-max text-brand-primary"
          >
            <span className="mt-0 font-semibold">View my work</span>
            <span className="flex items-center justify-center flex-shrink-0 w-5 h-5 origin-center rounded-full shadow-zinc-900 animate-bounce text-brand-primary ">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="w-full h-full"
              >
                <path d="M10 3a.75.75 0 01.75.75v10.638l3.96-4.158a.75.75 0 111.08 1.04l-5.25 5.5a.75.75 0 01-1.08 0l-5.25-5.5a.75.75 0 111.08-1.04l3.96 4.158V3.75A.75.75 0 0110 3z" />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
export default Intro;
