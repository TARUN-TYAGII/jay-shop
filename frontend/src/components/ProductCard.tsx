"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { type Product, getImageUrl } from "@/lib/api";

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const hasDiscount = product.discount_price !== null && product.discount_price < product.price;
  const displayPrice = hasDiscount ? product.discount_price! : product.price;
  const discountPercent = hasDiscount ? Math.round(((product.price - product.discount_price!) / product.price) * 100) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -4 }}
    >
      <Card className="overflow-hidden group h-full flex flex-col">
        <Link href={`/product/${product.slug}`} className="block relative aspect-[3/4] overflow-hidden bg-muted">
          <Image
            src={getImageUrl(product.image)}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
          {hasDiscount && (
            <Badge variant="accent" className="absolute top-3 right-3 text-xs">
              {discountPercent}% OFF
            </Badge>
          )}
          {!product.in_stock && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <Badge variant="destructive" className="text-sm px-4 py-1">Out of Stock</Badge>
            </div>
          )}
        </Link>
        <CardContent className="flex flex-col flex-1 p-4 gap-2">
          <Link href={`/product/${product.slug}`}>
            <h3 className="font-semibold text-sm leading-tight line-clamp-2 hover:text-primary transition-colors" style={{ fontFamily: "var(--font-heading)" }}>
              {product.name}
            </h3>
          </Link>
          {product.category_name && (
            <span className="text-xs text-muted-foreground">{product.category_name}</span>
          )}
          <div className="flex items-center gap-2 mt-auto pt-2">
            <span className="text-lg font-bold text-primary">
              &#8377;{displayPrice}
            </span>
            {hasDiscount && (
              <span className="text-sm text-muted-foreground line-through">
                &#8377;{product.price}
              </span>
            )}
          </div>
          <Button
            size="sm"
            className="w-full mt-1"
            disabled={!product.in_stock}
            onClick={(e) => {
              e.preventDefault();
              addItem({
                id: product.id,
                name: product.name,
                slug: product.slug,
                price: product.price,
                discount_price: product.discount_price,
                image: product.image,
              });
            }}
          >
            <ShoppingCart className="h-4 w-4 mr-1" />
            Add to Cart
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
