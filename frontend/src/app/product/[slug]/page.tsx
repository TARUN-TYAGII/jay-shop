"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ShoppingCart, Check, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/context/CartContext";
import { getProduct, type Product, getImageUrl } from "@/lib/api";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  const { addItem } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (slug) {
      getProduct(slug)
        .then(setProduct)
        .catch(() => router.push("/catalog"))
        .finally(() => setLoading(false));
    }
  }, [slug, router]);

  const handleAddToCart = () => {
    if (!product) return;
    addItem({
      id: product.id,
      name: product.name,
      slug: product.slug,
      price: product.price,
      discount_price: product.discount_price,
      image: product.image,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="aspect-[3/4] bg-muted rounded-[var(--radius)] animate-pulse" />
          <div className="space-y-4">
            <div className="h-8 bg-muted rounded animate-pulse w-3/4" />
            <div className="h-6 bg-muted rounded animate-pulse w-1/4" />
            <div className="h-20 bg-muted rounded animate-pulse" />
            <div className="h-12 bg-muted rounded animate-pulse w-1/2" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) return null;

  const hasDiscount = product.discount_price !== null && product.discount_price < product.price;
  const displayPrice = hasDiscount ? product.discount_price! : product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.price - product.discount_price!) / product.price) * 100)
    : 0;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <Button variant="ghost" className="mb-6" onClick={() => router.back()}>
        <ArrowLeft className="mr-2 h-4 w-4" /> Back
      </Button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-muted"
        >
          <Image
            src={getImageUrl(product.image)}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
          {hasDiscount && (
            <Badge variant="accent" className="absolute top-4 right-4 text-sm px-3 py-1">
              {discountPercent}% OFF
            </Badge>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col"
        >
          <Link href={`/catalog?category=${product.category_slug}`}>
            <Badge variant="secondary" className="w-fit mb-3 cursor-pointer hover:bg-secondary/80">
              <Tag className="h-3 w-3 mr-1" />
              {product.category_name}
            </Badge>
          </Link>

          <h1 className="text-3xl lg:text-4xl font-bold mb-4" style={{ fontFamily: "var(--font-heading)" }}>
            {product.name}
          </h1>

          <div className="flex items-center gap-3 mb-4">
            <span className="text-3xl font-bold text-primary">&#8377;{displayPrice}</span>
            {hasDiscount && (
              <>
                <span className="text-xl text-muted-foreground line-through">&#8377;{product.price}</span>
                <Badge variant="accent">Save &#8377;{product.price - product.discount_price!}</Badge>
              </>
            )}
          </div>

          <Badge
            variant={product.in_stock ? "default" : "destructive"}
            className="w-fit mb-6"
          >
            {product.in_stock ? "In Stock" : "Out of Stock"}
          </Badge>

          <Separator className="mb-6" />

          <p className="text-muted-foreground leading-relaxed mb-8">{product.description}</p>

          <div className="flex gap-3 mt-auto">
            <Button
              size="lg"
              className="flex-1 text-base"
              disabled={!product.in_stock}
              onClick={handleAddToCart}
            >
              {added ? (
                <>
                  <Check className="mr-2 h-5 w-5" /> Added to Cart
                </>
              ) : (
                <>
                  <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
                </>
              )}
            </Button>
            <Link href="/cart">
              <Button size="lg" variant="outline" className="text-base">
                Go to Cart
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
