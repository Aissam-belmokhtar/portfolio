"use client";

import { motion } from "framer-motion";

export default function Terminal() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className="bg-[#0a0a0a] border border-border rounded-xl p-6 font-mono text-sm overflow-x-auto"
    >
      <div className="flex gap-2 mb-4 pb-4 border-b border-border">
        <div className="w-3 h-3 rounded-full bg-red-500" />
        <div className="w-3 h-3 rounded-full bg-yellow-500" />
        <div className="w-3 h-3 rounded-full bg-green-500" />
      </div>

      <div className="space-y-1">
        <div className="flex gap-2">
          <span className="text-primary">$</span>
          <span>whoami</span>
        </div>
        <div className="text-slate-400 mb-3">Full-Stack Developer & AI Prompt Engineer</div>

        <div className="flex gap-2">
          <span className="text-primary">$</span>
          <span>cat skills.json</span>
        </div>
        <div className="text-slate-400 mb-3">
          {"{"}
          <br />
          &nbsp;&nbsp;&quot;frontend&quot;: [&quot;React&quot;, &quot;Next.js&quot;, &quot;Tailwind CSS&quot;],
          <br />
          &nbsp;&nbsp;&quot;backend&quot;: [&quot;Node.js&quot;, &quot;Express&quot;],
          <br />
          &nbsp;&nbsp;&quot;database&quot;: [&quot;SQL&quot;, &quot;PostgreSQL&quot;],
          <br />
          &nbsp;&nbsp;&quot;ai&quot;: [&quot;Prompt Engineering&quot;, &quot;LLM Integration&quot;]
          <br />
          {"}"}
        </div>

        <div className="flex gap-2">
          <span className="text-primary">$</span>
          <span>current_status</span>
        </div>
        <div className="text-green-500">
          Building intelligent web applications
          <span className="inline-block w-2 h-4 bg-primary ml-1 align-middle animate-blink" />
        </div>
      </div>
    </motion.div>
  );
}
