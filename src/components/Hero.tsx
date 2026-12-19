import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] },
});

const Hero = () => {
  return (
    <section
      id="home"
      className="relative h-[calc(100svh-4rem)] min-h-[520px] w-full overflow-hidden bg-black"
    >
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src="carvid.mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      {/* Soft fade so the text reads cleanly over the video */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-16 text-white sm:px-8 sm:pb-24">
        <motion.h1
          {...rise(0.2)}
          className="max-w-4xl text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl"
        >
          Hopkinton Car Club
        </motion.h1>

        <motion.p
          {...rise(0.4)}
          className="mt-5 max-w-xl text-lg text-white/80 sm:text-2xl"
        >
          Experience the Thrill of Our First Cars &amp; Coffee
        </motion.p>

        <motion.div {...rise(0.6)} className="mt-10">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-3 rounded-full bg-white px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-black transition-colors duration-200 hover:bg-gray-200"
          >
            View Gallery
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
