import Link from "next/link"; // Import the Link component
import Image from "next/image";

function Thumbnail(props) {
  return (
    <li className="flex opacity-100">
      <Link
        className="relative flex-grow outline-none group card"
        href={props.link}
      >
        <div className="absolute overflow-hidden opacity-0 group-hover:opacity-100 flex flex-col w-full h-full p-2 transition-all duration-500 bg-white dark:border transform-gpu  dark:bg-brand-muted border-neutral-200 group-hover:-translate-y-1  group-hover:border-opacity-90 group-active:translate-y-0 group-hover:scale-[102%] group-active:scale-100 dark:border-zinc-800 group-active:shadow-none dark:group-hover:shadow-[--royal-amethyst] aspect-auto rounded-[1.25rem] group-active:opacity-0 focus-base">
          <span className="card-glow"></span>
        </div>
        <div className="absolute inset-0 flex flex-col w-full h-full overflow-hidden transition-all bg-brand-primary aspect-auto rounded-2xl group-active:shadow-none transform-gpu group-hover:-translate-y-1 group-hover:border-opacity-90 group-active:translate-y-0"></div>
        <div className="relative flex flex-col w-full h-full p-2 transition-all duration-500 bg-white border transform-gpu dark:bg-brand-muted border-neutral-200 group-hover:-translate-y-1 group-hover:shadow-slate-200 group-hover:border-opacity-90 group-active:translate-y-0 dark:border-zinc-800 group-active:shadow-none group-hover:shadow-xl dark:group-hover:shadow-[--royal-amethyst] rounded-2xl focus-base">
          <div className="relative w-full overflow-hidden aspect-[4/3] rounded-xl will-change-transform">
            <Image
              src={props.image}
              alt={props.alt}
              width={400}
              height={300}
              priority
              className="object-cover w-full h-full transition-transform duration-500 pointer-events-none select-none transform-gpu group-hover:scale-105 group-focus-visible:scale-105"
            />
          </div>
          <div className="flex flex-col justify-center flex-grow px-2 pt-4 pb-4">
            <span className="text-2xl font-semibold leading-6 tracking-wide text-brand-tertiary">
              {props.title}
            </span>
            {props.description ? ( // Conditionally render the second paragraph
              <span className="mt-2 text-lg leading-6 opacity-75 text-brand-tertiary">
                {props.description}
              </span>
            ) : null}
          </div>
        </div>
      </Link>
    </li>
  );
}

export default Thumbnail;
