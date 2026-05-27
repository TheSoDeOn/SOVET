import Image from "next/image";
import React from "react";
import CountDown from "./CountDown";

const Offer = () => {
  return (
    <div className="bg-black h-screen flex flex-col md:flex-row md:justify-between md:bg-[url('/offerBg.png')] md:h-[70vh]">
      {/* TEXT CONTAINER */}
      <div className="flex-1 flex flex-col justify-center items-center text-center gap-8 p-6">
        <h1 className="text-blueBSTU text-4xl font-bold xl:text-5xl">Регистрируйся на «Твой ход» прямо сейчас! </h1>
        <p className="text-blueBSTU xl:text-xl">
        «Твой Ход» — Всероссийский студенческий проект от Росмолодёжь.
        Не упусти шанс выиграть 1 000 000 ₽ на реализацию своих идей!
        </p>
        <CountDown/>
        <button className="bg-blueBSTU text-white rounded-md py-3 px-6">Перейти</button>
      </div>
      {/* IMAGE CONTAINER */}
      <div className="flex-1 w-full relative md:h-full">
        <Image src="/offerProduct.png" alt="" fill className="object-contain" />
      </div>
    </div>
  );
};

export default Offer;
