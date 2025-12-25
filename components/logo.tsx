import Image from "next/image";
import logo from "@/public/logo.png";

const Logo = () => {
  return (
    <div>
      <Image src={logo} className="w-10 h-10" alt="logo masjid" />
    </div>
  );
};

export default Logo;
