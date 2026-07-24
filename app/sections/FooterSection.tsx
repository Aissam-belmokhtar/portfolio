"use client";

import { motion } from "framer-motion";

export default function FooterSection() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="text-center py-12 px-6 border-t border-border"
    >
      <p className="text-muted text-sm mb-2">
        Built with passion, React, and a lot of coffee ☕
      </p>
      <p className="text-muted/50 text-sm">
        © {new Date().getFullYear()} All rights reserved.
      </p>
    </motion.footer>
  );
}
