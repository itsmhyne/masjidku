"use client";
import { AlignLeftIcon, LayoutDashboard } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Link as ScrollLink } from "react-scroll";
import { useState } from "react";
import Logo from "./logo";

const links = [
  { name: "home", path: "home" },
  { name: "about", path: "about" },
  { name: "projects", path: "projects" },
  { name: "contact", path: "contact" },
];

const NavMobile = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger
        className="text-white flex items-center justify-center bodymedium"
        onClick={() => setIsOpen(true)}
      >
        <AlignLeftIcon />
      </SheetTrigger>
      <SheetContent className="bg-primary border-none text-white">
        <div className="flex flex-col pt-16 pb-8 items-center justify-between h-full">
          <SheetHeader>
            <SheetTitle>
              <Logo />
            </SheetTitle>
            <SheetDescription className="sr-only">navigatipn</SheetDescription>
          </SheetHeader>
          <ul className="w-full flex flex-col gap-10 justify-center text-center">
            {links.map((link, index) => {
              return (
                <li
                  key={index}
                  className="text-white uppercase font-primary font-medium tracking-[1.2px]"
                >
                  <ScrollLink
                    to={link.path}
                    className="cursor-pointer"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </ScrollLink>
                </li>
              );
            })}
          </ul>
          <LayoutDashboard />
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default NavMobile;
