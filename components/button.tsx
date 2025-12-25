"use client";
import { ArrowUpRight } from "lucide-react";

type buttonProps = {
  text: string;
};
export default function Button({ text }: buttonProps) {
  return (
    <button className="w-fit h-13.5 py-1.25 pl-2.5 pr-1.25 flex items-center justify-between min-w-50 group bg-chart-5 gap-2.5">
      <div className="flex-1 text-white text-center tracking-[1.2px] bodymedium font-medium uppercase">
        {text}
      </div>
      <div className="w-11 h-11 bg-primary flex items-center justify-center">
        <ArrowUpRight className="text-white bodymedium group-hover:rotate-45 transition-all duration-200" />
      </div>
    </button>
  );
}
// Author : M. Hamdan Yusuf 😎
