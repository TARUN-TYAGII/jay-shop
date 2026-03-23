"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BookOpen, PenTool, GraduationCap, Palette, Baby, BookMarked } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { type Category } from "@/lib/api";

const categoryIcons: Record<string, React.ReactNode> = {
  fiction: <BookOpen className="h-8 w-8" />,
  "non-fiction": <BookMarked className="h-8 w-8" />,
  "childrens-books": <Baby className="h-8 w-8" />,
  academic: <GraduationCap className="h-8 w-8" />,
  stationery: <PenTool className="h-8 w-8" />,
  "art-supplies": <Palette className="h-8 w-8" />,
};

export default function CategoryCard({ category, index }: { category: Category; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -4 }}
    >
      <Link href={`/catalog?category=${category.slug}`}>
        <Card className="overflow-hidden group cursor-pointer hover:shadow-lg transition-shadow duration-300">
          <CardContent className="flex flex-col items-center justify-center p-6 gap-3 text-center">
            <div className="p-4 rounded-full bg-secondary text-foreground group-hover:bg-white group-hover:text-black transition-colors duration-300">
              {categoryIcons[category.slug] || <BookOpen className="h-8 w-8" />}
            </div>
            <h3 className="font-semibold text-sm" style={{ fontFamily: "var(--font-heading)" }}>
              {category.name}
            </h3>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}
