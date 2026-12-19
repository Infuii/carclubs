import { motion } from "framer-motion";

const SPONSORS = [
  { src: "sponsor.png", alt: "Sponsor 1" },
  { src: "sponsor2.png", alt: "Sponsor 2" },
  { src: "sponsor3.jpg", alt: "Sponsor 3" },
];

const Sponsors = () => {
  return (
    <div className="border-b border-gray-200 bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mb-14 flex flex-col items-center gap-4 text-center"
        >
          <h2 className="text-4xl font-bold tracking-tight text-black sm:text-5xl">
            2024 Partners
          </h2>
          <div className="h-1 w-16 bg-club" />
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {SPONSORS.map((s, i) => (
            <motion.div
              key={s.src}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="flex h-48 items-center justify-center rounded-2xl border border-gray-200 bg-white p-8 sm:h-56"
            >
              <img
                src={s.src}
                alt={s.alt}
                loading="lazy"
                className="max-h-full max-w-full object-contain"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sponsors;
