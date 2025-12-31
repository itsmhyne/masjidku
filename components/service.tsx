"use client";
import { LucideBookOpenText } from "lucide-react";
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Button } from "./ui/button";

const serviceData = [
  {
    name: "construction",
    icon: <LucideBookOpenText />,
    title: "Madrasah Diniyah",
    description:
      "Kami memberikan pendidikan yang berdasarkan Al-Quran dan Hadits. Disertai ustadz dan ustadzah yang sangat kompeten dalam mengajar. Waktu pengajaran setiap hari mulai waktu asar sampai jam 5, dan hari minggu libur.",
    serviceList: [
      "Lorem ipsum dolor sit amet.",
      "Lorem ipsum dolor sit amet.",
      "Lorem ipsum dolor sit amet.",
    ],
    thumbs: [
      {
        url: "/assets/img/services/thumb-1.jpg",
      },
      {
        url: "/assets/img/services/thumb-2.jpg",
      },
    ],
  },
  {
    name: "sholawat",
    icon: <LucideBookOpenText />,
    title: "Madrasah Diniyah",
    description:
      "Kami memberikan pendidikan yang berdasarkan Al-Quran dan Hadits. Disertai ustadz dan ustadzah yang sangat kompeten dalam mengajar. Waktu pengajaran setiap hari mulai waktu asar sampai jam 5, dan hari minggu libur.",
    serviceList: [
      "Lorem ipsum dolor sit amet.",
      "Lorem ipsum dolor sit amet.",
      "Lorem ipsum dolor sit amet.",
    ],
    thumbs: [
      {
        url: "/assets/img/services/thumb-3.jpg",
      },
      {
        url: "/assets/img/services/thumb-4.jpg",
      },
    ],
  },
  {
    name: "yasin",
    icon: <LucideBookOpenText />,
    title: "Madrasah Diniyah",
    description:
      "Kami memberikan pendidikan yang berdasarkan Al-Quran dan Hadits. Disertai ustadz dan ustadzah yang sangat kompeten dalam mengajar. Waktu pengajaran setiap hari mulai waktu asar sampai jam 5, dan hari minggu libur.",
    serviceList: [
      "Lorem ipsum dolor sit amet.",
      "Lorem ipsum dolor sit amet.",
      "Lorem ipsum dolor sit amet.",
    ],
    thumbs: [
      {
        url: "/assets/img/services/thumb-4.jpg",
      },
      {
        url: "/assets/img/services/thumb-5.jpg",
      },
    ],
  },
  {
    name: "pengajian",
    icon: <LucideBookOpenText />,
    title: "Madrasah Diniyah",
    description:
      "Kami memberikan pendidikan yang berdasarkan Al-Quran dan Hadits. Disertai ustadz dan ustadzah yang sangat kompeten dalam mengajar. Waktu pengajaran setiap hari mulai waktu asar sampai jam 5, dan hari minggu libur.",
    serviceList: [
      "Lorem ipsum dolor sit amet.",
      "Lorem ipsum dolor sit amet.",
      "Lorem ipsum dolor sit amet.",
    ],
    thumbs: [
      {
        url: "/assets/img/services/thumb-5.jpg",
      },
      {
        url: "/assets/img/services/thumb-6.jpg",
      },
    ],
  },
];

const Service = () => {
  const [activeTab, setActiveTab] = useState("madin");

  return (
    <section className="pt-16 lg:pt-32" id="services">
      <div className="container mx-auto">
        <div className="">
          <h2 className="heading2 mb-3">Solution we Provide</h2>
          <p className="mb-11 max-w-120 mx-auto bodymedium">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia,
            repellat!
          </p>
        </div>
        {/* tabs */}
        <Tabs defaultValue="construction">
          <TabsList className="grid w-full grid-cols-2">
            {serviceData.map((item) => {
              return (
                <TabsTrigger
                  key={item.name}
                  value={item.name}
                  className="w-full rounded-none h-25 flex items-center relative shadow-custom p-0 outline-none"
                >
                  {item.title}
                </TabsTrigger>
              );
            })}
          </TabsList>
          <TabsContent value="construction">acc</TabsContent>
          <TabsContent value="password">pw</TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default Service;
