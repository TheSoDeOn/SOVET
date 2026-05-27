import React from "react";
import Menu from "./Menu";
import Link from "next/link";
import CartIcon from "./CartIcon";
import Image from "next/image";
import UserLinks from "./UserLinks";

const Navbar = () => {
  const user = false;
  return (
    <div className="h-12 text-blueBSTU p-5 flex items-center justify-between border-b-2 border-b-skyBlueBSTU uppercase md:h-20 lg:px-25 xl:px-35">
      {/* LEFT LINKS */}
      <div className="hidden md:flex gap-4 flex-1">
        <Link href="/">Главная</Link>
        <Link href="/menu">Все возможности</Link>
        <Link href="/menu">Играй и развивайся!</Link>
      </div>
      {/* LOGO */}
      <div className="text-xl md:font-bold flex items-center justify-center gap-2 flex-1 md:text-center">
        <Image src="/logo.jpg" alt="" width={55} height={55} />
        <Link href="/">С.О.В.Е.Т.</Link>
      </div>
      {/* MOBILE MENU */}
      <div className="md:hidden">
        <Menu />
      </div>
      {/* RIGHT LINKS */}
      <div className="hidden md:flex gap-3 items-center justify-end flex-1">
        <div className="md:absolute top-3 r-2 lg:static flex items-center gap-2 cursor-pointer bg-skyBlueBSTU px-1 rounded-md">
          <Image src="/phone.png" alt="" width={20} height={20} />
          <span className="text-white">8 (800) 555 35 35</span>
        </div>
        <UserLinks/>
      </div>
    </div>
  );
};

export default Navbar;
