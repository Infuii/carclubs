import React from "react";
import { motion } from "framer-motion";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const WEB3FORMS_KEY = import.meta.env.ACCESS_KEY as string | undefined;

const inputClass =
  "block w-full rounded-xl border border-gray-300 bg-white px-4 py-3.5 text-gray-900 placeholder-gray-500 transition-colors focus:border-club focus:outline-none focus:ring-1 focus:ring-club";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
};

const Contact = () => {
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.target as HTMLFormElement;
    const formData = new FormData(form);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      message: formData.get("message"),
    };

    if (!data.name || !data.email || !data.message) {
      toast.error("Please fill in all required fields.");
      return;
    }

    if (WEB3FORMS_KEY) formData.append("access_key", WEB3FORMS_KEY);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        toast.success("Form Submitted Successfully");
        form.reset();
      } else {
        toast.error("Failed to send message. Please try again.");
        console.error("Error", result);
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("Failed to send message. Please try again.");
    }
  };

  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-20">
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.7 }}
          className="lg:col-span-5"
        >
          <h2 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Contact Us
          </h2>
          <div className="mt-4 h-1 w-16 bg-club" />

          <dl className="mt-10 space-y-6">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
                Email
              </dt>
              <dd className="mt-1">
                <a
                  href="mailto:support@hopkintoncarclub.com"
                  className="text-lg font-medium text-gray-900 transition-colors hover:text-club"
                >
                  support@hopkintoncarclub.com
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
                Phone
              </dt>
              <dd className="mt-1">
                <a
                  href="tel:5082026778"
                  className="text-lg font-medium text-gray-900 transition-colors hover:text-club"
                >
                  508-202-6778
                </a>
              </dd>
            </div>
          </dl>
        </motion.div>

        <motion.form
          {...fadeUp}
          transition={{ duration: 0.7, delay: 0.1 }}
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7"
        >
          <div>
            <label htmlFor="name" className="sr-only">
              Name
            </label>
            <input
              type="text"
              name="name"
              id="name"
              autoComplete="name"
              placeholder="Name *"
              required
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="email" className="sr-only">
              Email
            </label>
            <input
              type="email"
              name="email"
              id="email"
              autoComplete="email"
              placeholder="Email *"
              required
              className={inputClass}
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="phone" className="sr-only">
              Phone number
            </label>
            <input
              type="text"
              name="phone"
              id="phone"
              autoComplete="tel"
              placeholder="Phone number"
              className={inputClass}
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="message" className="sr-only">
              Comment
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              placeholder="Message *"
              required
              className={`${inputClass} resize-none`}
            />
          </div>

          <div className="sm:col-span-2">
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center rounded-full bg-club px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-white transition-colors duration-200 hover:bg-club-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-club focus-visible:ring-offset-2 sm:w-auto"
            >
              Send
            </button>
          </div>
        </motion.form>
      </div>

      <ToastContainer position="bottom-right" theme="light" />
    </div>
  );
};

export default Contact;
