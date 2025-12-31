"use client";
import { AlignLeftIcon } from "lucide-react";
import path from "path";
import { Link as ScrollLink } from "react-scroll";
import NavMobile from "./nav-mobile";
import Logo from "./logo";

const links = [
  { name: "home", path: "home" },
  { name: "about", path: "about" },
  { name: "services", path: "services" },
  { name: "projects", path: "projects" },
  { name: "contact", path: "contact" },
];

const Header = () => {
  return (
    <header className="bg-primary py-4">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* logo */}
          <div>
            <Logo />
          </div>
          {/* nav pc */}
          <nav className="hidden lg:flex items-center gap-12">
            <ul className="flex">
              {links.map((link, index) => {
                return (
                  <li
                    key={index}
                    className="text-white text-sm uppercase font-medium tracking-[1.2px] after:content-['/'] after:mx-4 last:after:content-none after:text-chart-5"
                  >
                    <ScrollLink
                      to={link.path}
                      smooth
                      spy
                      className="cursor-pointer"
                      activeClass="text-chart-5"
                    >
                      {link.name}
                    </ScrollLink>
                  </li>
                );
              })}
            </ul>
            <button className="w-50 h-13.5 py-1.25 pl-2.5 pr-1.25 items-center justify-between min-w-50 group">
              <div></div>
            </button>
          </nav>
          {/* nav mobile */}
          <nav className="lg:hidden text-white">
            <NavMobile />
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
