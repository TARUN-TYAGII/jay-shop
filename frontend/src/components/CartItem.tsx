"use client";

import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart, type CartItem as CartItemType } from "@/context/CartContext";
import { getImageUrl } from "@/lib/api";

export default function CartItemRow({ item }: { item: CartItemType }) {
  const { updateQuantity, removeItem } = useCart();
  const unitPrice = item.discount_price ?? item.price;

  return (
    <div className="flex gap-4 py-4 border-b border-border last:border-0">
      <div className="relative w-20 h-24 rounded-[var(--radius)] overflow-hidden bg-muted flex-shrink-0">
        <Image
          src={getImageUrl(item.image)}
          alt={item.name}
          fill
          className="object-cover"
          sizes="80px"
        />
      </div>

      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-sm line-clamp-2" style={{ fontFamily: "var(--font-heading)" }}>
          {item.name}
        </h3>
        <p className="text-sm text-primary font-medium mt-1">
          &#8377;{unitPrice}
          {item.discount_price !== null && item.discount_price < item.price && (
            <span className="text-xs text-muted-foreground line-through ml-2">&#8377;{item.price}</span>
          )}
        </p>

        <div className="flex items-center gap-2 mt-2">
          <Button
            variant="outline"
            size="icon"
            className="h-7 w-7"
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
          >
            <Minus className="h-3 w-3" />
          </Button>
          <span className="text-sm font-medium w-8 text-center">{item.quantity}</span>
          <Button
            variant="outline"
            size="icon"
            className="h-7 w-7"
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
          >
            <Plus className="h-3 w-3" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 ml-auto text-destructive hover:text-destructive"
            onClick={() => removeItem(item.id)}
          >
            <Trash2 className="h-3 w-3" />
          </Button>
        </div>
      </div>

      <div className="text-right flex-shrink-0">
        <span className="font-semibold text-sm">&#8377;{unitPrice * item.quantity}</span>
      </div>
    </div>
  );
}
