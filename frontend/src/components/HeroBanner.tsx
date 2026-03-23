"use client";

import { motion } from "framer-motion";
import { ArrowRight, BookOpen } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-[#111111] text-white border-b border-border">
      <div className="absolute inset-0 opacity-[0.04]">
        <div className="absolute top-10 left-10 w-32 h-32 border border-white rounded-full" />
        <div className="absolute bottom-20 right-20 w-48 h-48 border border-white rounded-full" />
        <div className="absolute top-1/2 left-1/3 w-24 h-24 border border-white rounded-full" />
        <div className="absolute top-20 right-1/4 w-16 h-16 border border-white rounded-full" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <BookOpen className="h-8 w-8 text-white/60" />
              <span className="text-white/50 font-medium tracking-[0.2em] uppercase text-xs">
                Welcome to
              </span>
            </div>
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-white"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Sandeep
            </h1>
            <p className="text-lg sm:text-xl text-white/60 mb-8 leading-relaxed">
              Your trusted destination for quality books, academic materials, stationery,
              and art supplies. Browse our collection and order easily via WhatsApp.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap gap-4"
          >
            <Link href="/catalog">
              <Button size="lg" className="text-base font-semibold bg-white text-black hover:bg-white/90">
                Browse Catalog
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <a href="https://wa.me/917015214941" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="text-base border-white/20 text-white hover:bg-white/10 hover:text-white">
                Contact on WhatsApp
              </Button>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
