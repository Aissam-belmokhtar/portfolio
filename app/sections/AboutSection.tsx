"use client";

import { motion } from "framer-motion";
import SectionLabel from "@/app/components/SectionLabel";
import Terminal from "@/app/components/Terminal";
import ProfileImage from "@/app/components/ProfileImage";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <SectionLabel number="01" label="About" />
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            The Architect Behind
            <br />
            <span className="text-gradient">The Code</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-muted leading-relaxed mb-6"
          >
            I don&apos;t just write code—I engineer experiences. With expertise spanning
            the full stack and a deep understanding of AI prompting, I bridge the gap
            between human intent and machine execution.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-muted leading-relaxed"
          >
            From crafting pixel-perfect interfaces with React and Tailwind to designing
            robust backends with Node.js and SQL, I bring ideas to life. My unique edge?
            I speak fluent AI—turning complex prompts into powerful features.
          </motion.p>
        </div>

        {/* Right side: Profile Image + Terminal stacked */}
        <div className="flex flex-col items-center gap-8">
          <ProfileImage
            src="/images/profileimage.jpg"
            alt="Your Name"
            size="xl"
          />
          <Terminal />
        </div>
      </div>
    </section>
  );
}
