import Link from "next/link";
import React from "react";
import Image from "next/image";

const Footer = () => {
  return (
    <div className="h-12 md:h-24 p-4 lg:px-20 xl:px-40 text-blueBSTU flex items-center justify-between">
      <div className="text-xl md:font-bold flex items-center gap-3 flex-1 md:text-center">
        <Image src="/logo.jpg" alt="" width={35} height={35} />
        <Link href="/">С.О.В.Е.Т.</Link>
      </div>
      <p>2026</p>
    </div>
  );
};

export default Footer;
