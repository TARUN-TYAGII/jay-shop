import { BookOpen, Phone, MapPin, MessageCircle } from "lucide-react";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";

const WHATSAPP_NUMBER = "917015214941";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-[#0e0e0e] mt-auto">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="h-6 w-6 text-primary" />
              <span className="text-lg font-bold" style={{ fontFamily: "var(--font-heading)" }}>
                Sandeep
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your trusted neighborhood bookshop for quality books, academic materials, stationery, and art supplies.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4" style={{ fontFamily: "var(--font-heading)" }}>Quick Links</h3>
            <nav className="flex flex-col gap-2 text-sm text-muted-foreground">
              <Link href="/" className="hover:text-primary transition-colors">Home</Link>
              <Link href="/catalog" className="hover:text-primary transition-colors">Browse Catalog</Link>
              <Link href="/cart" className="hover:text-primary transition-colors">My Cart</Link>
              <Link href="/catalog?category=stationery" className="hover:text-primary transition-colors">Stationery</Link>
            </nav>
          </div>

          <div>
            <h3 className="font-semibold mb-4" style={{ fontFamily: "var(--font-heading)" }}>Contact Us</h3>
            <div className="flex flex-col gap-3 text-sm text-muted-foreground">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp: +91 7015214941
              </a>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                +91 7015214941
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Sandeep, Local Market
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        <p className="text-center text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} Sandeep. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
