"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, MessageCircle, Trash2, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import CartItemRow from "@/components/CartItem";
import { useCart } from "@/context/CartContext";

const WHATSAPP_NUMBER = "917015214941";

export default function CartPage() {
  const { items, totalItems, totalPrice, clearCart } = useCart();
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");

  const buildWhatsAppMessage = () => {
    let msg = `Hi! I'd like to order from Sandeep Bookshop:\n\n`;
    items.forEach((item, i) => {
      const price = item.discount_price ?? item.price;
      msg += `${i + 1}. "${item.name}" x${item.quantity} - Rs. ${price * item.quantity}\n`;
    });
    msg += `\n*Total: Rs. ${totalPrice}*\n`;
    if (name) msg += `\nName: ${name}`;
    if (address) msg += `\nAddress: ${address}`;
    if (note) msg += `\nNote: ${note}`;
    return encodeURIComponent(msg);
  };

  const handleOrder = () => {
    const msg = buildWhatsAppMessage();
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <ShoppingCart className="h-7 w-7 text-primary" />
          <h1 className="text-3xl font-bold" style={{ fontFamily: "var(--font-heading)" }}>
            Your Cart
          </h1>
          {totalItems > 0 && (
            <span className="text-muted-foreground">({totalItems} item{totalItems !== 1 ? "s" : ""})</span>
          )}
        </div>
      </motion.div>

      {items.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20"
        >
          <ShoppingCart className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2" style={{ fontFamily: "var(--font-heading)" }}>
            Your cart is empty
          </h2>
          <p className="text-muted-foreground mb-6">Start adding books and stationery to your cart!</p>
          <Link href="/catalog">
            <Button size="lg">
              <ArrowLeft className="mr-2 h-4 w-4" /> Browse Catalog
            </Button>
          </Link>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg">Cart Items</CardTitle>
                <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive" onClick={clearCart}>
                  <Trash2 className="h-4 w-4 mr-1" /> Clear All
                </Button>
              </CardHeader>
              <CardContent>
                {items.map((item) => (
                  <CartItemRow key={item.id} item={item} />
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div>
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="text-lg">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal ({totalItems} items)</span>
                  <span className="font-medium">&#8377;{totalPrice}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Delivery</span>
                  <span className="text-primary font-medium">To be discussed</span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span className="font-semibold">Total</span>
                  <span className="text-xl font-bold text-primary">&#8377;{totalPrice}</span>
                </div>

                <Separator />

                <div className="space-y-3">
                  <h3 className="font-semibold text-sm" style={{ fontFamily: "var(--font-heading)" }}>
                    Your Details
                  </h3>
                  <div>
                    <Label htmlFor="name" className="text-xs">Name</Label>
                    <Input
                      id="name"
                      placeholder="Your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="address" className="text-xs">Delivery Address</Label>
                    <Textarea
                      id="address"
                      placeholder="Your address"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="mt-1"
                      rows={2}
                    />
                  </div>
                  <div>
                    <Label htmlFor="note" className="text-xs">Special Note (optional)</Label>
                    <Input
                      id="note"
                      placeholder="Any special instructions"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      className="mt-1"
                    />
                  </div>
                </div>

                <Button size="lg" className="w-full text-base mt-4" onClick={handleOrder}>
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Order via WhatsApp
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  Your order will be sent to our WhatsApp. We&apos;ll confirm availability and delivery details.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
