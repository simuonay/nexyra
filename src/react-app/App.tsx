// src/App.tsx

import React from "react";
import { motion } from "framer-motion";

const services = [
  "SEO & Growth Strategy",
  "Paid Ads Management",
  "Social Media Marketing",
  "Conversion Optimization",
  "Brand Positioning",
  "Analytics & Reporting",
];

const portfolio = [
  { name: "CloudScale", result: "+214% qualified leads" },
  { name: "Finovo", result: "3.8x ROAS increase" },
  { name: "Shopora", result: "+67% conversion rate" },
];

const testimonials = [
  {
    quote:
      "Nexyra transformed our acquisition strategy. The results were immediate and measurable.",
    name: "Maya Chen",
    role: "CEO, CloudScale",
  },
  {
    quote:
      "A sharp, modern team that understands growth, creative, and performance equally well.",
    name: "Daniel Brooks",
    role: "Founder, Finovo",
  },
  {
    quote:
      "Their campaigns helped us scale faster while keeping our brand premium and consistent.",
    name: "Elena Ward",
    role: "CMO, Shopora",
  },
];

const pricing = [
  {
    name: "Launch",
    price: "$1,499",
    features: ["Strategy audit", "SEO setup", "2 ad campaigns", "Monthly report"],
  },
  {
    name: "Growth",
    price: "$3,499",
    popular: true,
    features: ["Full funnel strategy", "Paid ads", "Landing pages", "Weekly reporting"],
  },
  {
    name: "Scale",
    price: "$6,999",
    features: ["Omnichannel growth", "CRO testing", "Creative production", "Dedicated strategist"],
  },
];

export default function App() {
  return (
    <main className="min-h-screen bg-slate-950 text-white overflow-hidden">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.35),transparent_35%),radial-gradient(circle_at_top_left,rgba(14,165,233,0.22),transparent_30%)]" />

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <div className="text-2xl font-bold tracking-tight">
          Nexyra<span className="text-blue-400">.</span>
        </div>
        <div className="hidden gap-8 text-sm text-slate-300 md:flex">
          <a href="#services" className="hover:text-white">Services</a>
          <a href="#portfolio" className="hover:text-white">Portfolio</a>
          <a href="#pricing" className="hover:text-white">Pricing</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </div>
      </nav>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-4 inline-flex rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
            Digital growth for modern brands
          </p>
          <h1 className="text-5xl font-bold tracking-tight md:text-7xl">
            Scale smarter with a performance marketing agency.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
            Nexyra builds high-performing campaigns, conversion-focused funnels,
            and data-backed growth systems for ambitious SaaS and digital brands.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="#contact"
              className="rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-400 px-7 py-4 text-center font-semibold text-slate-950 shadow-lg shadow-blue-500/25 transition hover:scale-105"
            >
              Start Growing
            </a>
            <a
              href="#portfolio"
              className="rounded-2xl border border-white/10 bg-white/5 px-7 py-4 text-center font-semibold text-white transition hover:bg-white/10"
            >
              View Work
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-2xl backdrop-blur"
        >
          <div className="rounded-[1.5rem] bg-slate-900 p-6">
            <div className="mb-8 h-3 w-28 rounded-full bg-blue-400" />
            <div className="space-y-4">
              {[78, 92, 64, 88].map((width, i) => (
                <div key={i}>
                  <div className="mb-2 flex justify-between text-sm text-slate-400">
                    <span>Campaign {i + 1}</span>
                    <span>{width}%</span>
                  </div>
                  <div className="h-3 rounded-full bg-slate-800">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${width}%` }}
                      transition={{ delay: 0.4 + i * 0.15, duration: 0.8 }}
                      className="h-3 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white/5 p-5">
                <p className="text-3xl font-bold text-blue-300">4.2x</p>
                <p className="text-sm text-slate-400">Average ROAS</p>
              </div>
              <div className="rounded-2xl bg-white/5 p-5">
                <p className="text-3xl font-bold text-cyan-300">128%</p>
                <p className="text-sm text-slate-400">Lead Growth</p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-6 py-20">
        <SectionTitle title="Services" subtitle="Everything your brand needs to grow faster." />
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service, i) => (
            <motion.div
              key={service}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur transition hover:-translate-y-1 hover:bg-white/[0.07]"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/20 text-blue-300">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="text-xl font-semibold">{service}</h3>
              <p className="mt-3 text-slate-400">
                Strategic execution designed to increase visibility, pipeline,
                and long-term revenue.
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="portfolio" className="mx-auto max-w-7xl px-6 py-20">
        <SectionTitle title="Portfolio" subtitle="Growth results from recent campaigns." />
        <div className="grid gap-6 md:grid-cols-3">
          {portfolio.map((item) => (
            <div key={item.name} className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 to-blue-950/50 p-8">
              <div className="mb-12 h-40 rounded-2xl bg-gradient-to-br from-blue-500/30 to-cyan-400/10" />
              <h3 className="text-2xl font-bold">{item.name}</h3>
              <p className="mt-3 text-blue-300">{item.result}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <SectionTitle title="Testimonials" subtitle="Trusted by founders, marketers, and growth teams." />
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <div key={item.name} className="rounded-3xl border border-white/10 bg-white/[0.04] p-7">
              <p className="text-slate-300">“{item.quote}”</p>
              <div className="mt-6">
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm text-slate-400">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-7xl px-6 py-20">
        <SectionTitle title="Pricing" subtitle="Flexible plans for every growth stage." />
        <div className="grid gap-6 md:grid-cols-3">
          {pricing.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-3xl border p-8 ${
                plan.popular
                  ? "border-blue-400 bg-blue-500/10 shadow-xl shadow-blue-500/20"
                  : "border-white/10 bg-white/[0.04]"
              }`}
            >
              {plan.popular && (
                <p className="mb-4 inline-flex rounded-full bg-blue-400 px-3 py-1 text-sm font-semibold text-slate-950">
                  Most Popular
                </p>
              )}
              <h3 className="text-2xl font-bold">{plan.name}</h3>
              <p className="mt-4 text-4xl font-bold">{plan.price}</p>
              <p className="mt-2 text-slate-400">per month</p>
              <ul className="mt-6 space-y-3 text-slate-300">
                {plan.features.map((feature) => (
                  <li key={feature}>✓ {feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-4xl px-6 py-20">
        <SectionTitle title="Contact" subtitle="Ready to unlock your next growth stage?" />
        <form className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur">
          <div className="grid gap-5 md:grid-cols-2">
            <input className="rounded-2xl border border-white/10 bg-slate-900 px-5 py-4 outline-none focus:border-blue-400" placeholder="Name" />
            <input className="rounded-2xl border border-white/10 bg-slate-900 px-5 py-4 outline-none focus:border-blue-400" placeholder="Email" />
          </div>
          <input className="mt-5 w-full rounded-2xl border border-white/10 bg-slate-900 px-5 py-4 outline-none focus:border-blue-400" placeholder="Company" />
          <textarea className="mt-5 h-36 w-full rounded-2xl border border-white/10 bg-slate-900 px-5 py-4 outline-none focus:border-blue-400" placeholder="Tell us about your goals" />
          <button className="mt-6 w-full rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-400 px-7 py-4 font-semibold text-slate-950 transition hover:scale-[1.02]">
            Send Message
          </button>
        </form>
      </section>

      <footer className="border-t border-white/10 px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-slate-400 md:flex-row">
          <p className="text-white font-semibold">Nexyra.</p>
          <p>© 2026 Nexyra Digital Agency. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-white">LinkedIn</a>
            <a href="#" className="hover:text-white">X</a>
            <a href="#" className="hover:text-white">Instagram</a>
          </div>
        </div>
      </footer>
    </main>
  );
}

function SectionTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-12 text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-300">
        {title}
      </p>
      <h2 className="text-3xl font-bold md:text-5xl">{subtitle}</h2>
    </div>
  );
}
