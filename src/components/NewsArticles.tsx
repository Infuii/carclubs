import { motion } from "framer-motion";

const ARTICLES = [
  {
    image: "/cars32.png",
    alt: "Car Show",
    title: "First HHS Car Show Cruises to Success",
    excerpt:
      "The inaugural Hopkinton High School car show drew hundreds of spectators and dozens of unique vehicles, marking a successful debut for the school's car club...",
    href: "https://hopnews.com/first-hhs-car-show-cruises-to-success/",
  },
  {
    image: "/cars2.jpg",
    alt: "Car Club Meeting",
    title: "Shifting Gears: Hopkinton High's New Car Club",
    excerpt:
      "From a passionate idea to a thriving community, discover how the Hopkinton Car Club has become one of the school's most exciting new organizations...",
    href: "https://hhspress.org/21279/student-life/shifting-gears-hopkinton-highs-new-car-club/",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
};

const NewsArticles = () => {
  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.7 }}
          className="mb-14 flex flex-col gap-4 sm:mb-16"
        >
          <h2 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Latest News
          </h2>
          <div className="h-1 w-16 bg-club" />
        </motion.div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-8">
          {ARTICLES.map((article, i) => (
            <motion.a
              key={article.href}
              href={article.href}
              target="_blank"
              rel="noopener noreferrer"
              {...fadeUp}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition-shadow duration-300 hover:shadow-xl"
            >
              <div className="aspect-[16/10] overflow-hidden bg-gray-100">
                <img
                  src={article.image}
                  alt={article.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col p-7 sm:p-8">
                <h3 className="text-2xl font-bold tracking-tight text-gray-900">
                  {article.title}
                </h3>
                <p className="mt-3 flex-1 leading-relaxed text-gray-600">
                  {article.excerpt}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-club">
                  Read Full Article
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  >
                    &rarr;
                  </span>
                </span>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.p
          {...fadeUp}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-16 text-center text-lg text-gray-500"
        >
          Stay tuned for more updates and upcoming events!
        </motion.p>
      </div>
    </div>
  );
};

export default NewsArticles;
