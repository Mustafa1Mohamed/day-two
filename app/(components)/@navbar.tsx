"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-gray-900 text-white px-6 py-4 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
      
        <h1 className="text-xl font-bold tracking-wide">MyApp</h1>

      
        <ul className="hidden md:flex space-x-4">
          {["home", "about", "contact", "blog", "login", "weather","allContacts"].map(
            (item) => (
              <li key={item}>
                <Button
                  className="bg-amber-50 hover:bg-blue-950 text-black hover:text-white transition-colors"
                  asChild
                >
                  <Link href={`/${item === "home" ? "" : item}`}>
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </Link>
                </Button>
              </li>
            )
          )}
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden focus:outline-none"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
      {isOpen && (
        <ul className="md:hidden mt-4 flex flex-col space-y-3">
          {["home", "about", "contact", "blog", "login", "weather","allContacts"].map(
            (item) => (
              <li key={item}>
                <Button
                  className="w-full bg-amber-50 hover:bg-blue-950 text-black hover:text-white transition-colors"
                  asChild
                >
                  <Link href={`/${item === "home" ? "" : item}`}>
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </Link>
                </Button>
              </li>
            )
          )}
        </ul>
      )}
    </nav>
  );
}
