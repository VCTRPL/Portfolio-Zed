"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { facts, profile } from "@/lib/content";
import { SectionHead, Spotlight } from "./ui/effects";

const ease = [0.23, 1, 0.32, 1] as const;

export default function About() {
  return (
    <section id="about" className="relative py-28 sm:py-36">
      <div className="mx-auto grid w-[min(100%-48px,1280px)] gap-14 sm:w-[min(100%-96px,1280px)] lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <SectionHead label="About" title="The person who answers is the person who builds." accent={["builds."]} />
          <div className="mt-8 max-w-xl space-y-5 text-[17px] leading-relaxed text-muted">
            <p>
              I&apos;m Victor Paula, a web designer and developer from {profile.base}. I study Software Engineering at PUC Minas and
              run zed, a one-person web studio.
            </p>
            <p>
              My first client was XCAR, a car dealership in Betim. Now every car in their inventory has its own page, and buyers reach
              a salesperson in one tap. That is the kind of work I want to do for you: a site that brings in customers, built by someone
              you can talk to directly.
            </p>
          </div>
          <dl className="mt-10 grid max-w-xl gap-3 sm:grid-cols-2">
            {facts.map((f, i) => (
              <motion.div
                key={f.k}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.08, ease }}
              >
                <Spotlight className="h-full rounded-2xl p-5">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-dim">{f.k}</dt>
                  <dd className="mt-2 text-[16px] text-ink">{f.v}</dd>
                </Spotlight>
              </motion.div>
            ))}
          </dl>
        </div>

        <motion.div
          className="lg:col-span-5"
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1.1, ease }}
        >
          <div className="beam relative mx-auto max-w-[440px] rounded-[32px] p-2 [--beam-c:#2f6bff]">
            <div aria-hidden className="absolute -inset-10 -z-10 rounded-full bg-gradient-to-tr from-blue/30 via-transparent to-orange/30 blur-3xl" />
            <div className="overflow-hidden rounded-[26px] border border-white/10">
              <Image
                src={profile.photo}
                alt="Portrait of Victor Paula"
                width={936}
                height={1280}
                sizes="(min-width: 1024px) 440px, 90vw"
                className="block h-auto w-full transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between rounded-2xl border border-white/10 bg-bg/70 px-4 py-3 backdrop-blur-xl">
              <div>
                <p className="text-[15px] font-medium">{profile.name}</p>
                <p className="text-[13px] text-muted">{profile.role}</p>
              </div>
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-ink font-serif text-[22px] italic text-bg">z</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
