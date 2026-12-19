import type { ReactNode } from "react";
import { motion } from "framer-motion";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
};

const Label = ({ children }: { children: ReactNode }) => (
  <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-white">
    {children}
  </h3>
);

const About = () => {
  return (
    <div className="bg-black py-24 text-white sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-20">
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.8 }}
          className="lg:col-span-6"
        >
          <h2 className="text-4xl font-bold uppercase tracking-tight sm:text-5xl">
            Our Beginnings
          </h2>
          <div className="mt-4 h-1 w-16 bg-club" />

          <p className="mt-8 text-lg leading-relaxed text-gray-300">
            Welcome to the official website of the Hopkinton Car Club. We are a
            group of car-fanatic students from Hopkinton High School. If you are
            interested in joining our team or collaborating with us in the
            future, feel free to read further!
          </p>

          <div className="mt-12 space-y-10 border-t border-white/10 pt-10">
            <div>
              <Label>We Embrace Individuals</Label>
              <p className="text-lg leading-relaxed text-gray-300">
                First, Surya wanted to create a Car Club at HHS. Although many
                students expressed doubt that this rather unconventional idea
                would work out, they were soon proved wrong. After gathering
                some fellow car enthusiasts at HHS and securing an equally eager
                advisor, the founding members of our club filed a proposal to
                the school office. A few weeks later, HHS Car Club hit the road
                in the beginning of the 2023-2024 school year and has been
                running since.
              </p>
            </div>

            <div>
              <Label>Our Mission</Label>
              <p className="text-lg leading-relaxed text-gray-300">
                We strive to make a positive impact on our community. We host
                multiple events in different locations throughout the year that
                are completely free to the public. Our first Cars &amp; Coffee
                in April 2024 brought together hundreds of families and friends
                from dozens of towns. Our events also promote local causes. Our
                events are always in collaboration with various small businesses
                and charity organizations that have gained countless customers,
                donations, and volunteers from our car shows.
              </p>
            </div>

            <div>
              <Label>Outreach</Label>
              <p className="text-lg leading-relaxed text-gray-300">
                We are always open to new ways that we can help our community.
                If you would like to join or collaborate with us, DM{" "}
                <a
                  href="https://www.instagram.com/hhscarclub/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
                >
                  @hhscarclub
                </a>{" "}
                on Instagram or email us at{" "}
                <a
                  href="mailto:support@hopkintoncarclub.com"
                  className="text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
                >
                  support@hopkintoncarclub.com
                </a>
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          {...fadeUp}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="grid grid-cols-2 gap-4 self-start lg:sticky lg:top-24 lg:col-span-6 lg:grid-cols-1"
        >
          <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-gray-900">
            <img
              src="car7.JPG"
              alt="Car Clubbing 1"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-gray-900">
            <img
              src="car6.JPG"
              alt="Car Clubbing 2"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
