"use client";
import About from "@/components/about";
import Contact from "@/components/contact";
import Faq from "@/components/faq";
import Footer from "@/components/footer";
import Header from "@/components/header";
import Hero from "@/components/hero";
import Service from "@/components/service";
import Stats from "@/components/stats";
import Testimonial from "@/components/testimonial";
import Topbar from "@/components/topbar";
import Work from "@/components/work";
import { useEffect, useState } from "react";

export default function Home() {
  const [headerActive, setHeaderActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setHeaderActive(window.scrollY > 200);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div>
      {/* static header */}
      <div className="relative z-10">
        <Header />
      </div>
      {/* animated header */}
      <div
        className={`w-full transition-transform duration-500 fixed top-0 left-0 z-50 ${
          headerActive ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <Header />
      </div>
      <Hero />
      <About />
      <Stats />
      <Service />
      <Work />
      <Testimonial />
      <Faq />
      <Contact />
      <Footer />
    </div>
  );
}
// Author : M. Hamdan Yusuf 😎
