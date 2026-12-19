import {
  FaYoutube,
  FaInstagram,
  FaTiktok,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";

const SOCIALS = [
  {
    href: "https://www.youtube.com/channel/UCmhw8qIcyGMVHappkuv_i7w",
    label: "YouTube",
    Icon: FaYoutube,
  },
  {
    href: "https://www.instagram.com/hopkintoncarclub/",
    label: "Instagram",
    Icon: FaInstagram,
  },
  {
    href: "https://www.tiktok.com/@hopkintoncarclub",
    label: "TikTok",
    Icon: FaTiktok,
  },
];

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/gallery", label: "Gallery" },
  { href: "/#about", label: "About" },
  { href: "/#tickets", label: "News" },
  { href: "/#contact", label: "Contact" },
];

const Heading = ({ children }: { children: string }) => (
  <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-white">
    {children}
  </h3>
);

const Footer = () => {
  return (
    <footer className="bg-club-dark text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.5fr]">
          <div>
            <Heading>Hopkinton Car Club</Heading>
            <p className="max-w-xs text-sm leading-relaxed text-white/60">
              Bringing automotive enthusiasm to the Hopkinton community. Join us
              for events, showcases, and more.
            </p>
          </div>

          <div>
            <Heading>Follow Us</Heading>
            <div className="flex gap-3">
              {SOCIALS.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors duration-200 hover:border-white/40 hover:text-white"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <Heading>Useful Links</Heading>
            <ul className="space-y-3 text-sm">
              {LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-white/60 transition-colors hover:text-white"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <Heading>Contact</Heading>
            <ul className="space-y-3 text-sm text-white/60">
              <li className="flex items-center gap-3">
                <FaMapMarkerAlt className="shrink-0 text-white/40" />
                Hopkinton, MA, USA
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="shrink-0 text-white/40" />
                <a
                  href="mailto:support@hopkintoncarclub.com"
                  className="transition-colors hover:text-white"
                >
                  support@hopkintoncarclub.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaPhone className="shrink-0 text-white/40" />
                <a
                  href="tel:5082026778"
                  className="transition-colors hover:text-white"
                >
                  508-202-6778
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-white/10 pt-8 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Hopkinton Car Club. All rights
            reserved.
          </p>
          <p className="text-xs">
            Photo Credits: @shotbymo • @ps.newengland • @b_kerya • @sweaty_yes •
            @dhruvgshah
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
