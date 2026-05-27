"use client";
import { useCartStore } from "@/utils/store";
import { useSession } from "next-auth/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";
import { toast } from "react-toastify";

const CartPage = () => {
  const { products, totalItems, totalPrice, removeFromCart, resetCart } = useCartStore();
  const { data: session } = useSession();
  const router = useRouter();

  useEffect(() => {
    useCartStore.persist.rehydrate();
  }, []);

  const handleCheckout = async () => {
    if (!session) {
      router.push("/login");
    } else {
        const res = await fetch("http://localhost:3000/api/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            price: totalPrice,
            products,
            status: "Создан",
            userEmail: session.user.email,
          }),
        });
        resetCart()
        router.push(`/orders`)
        toast.success("Ваш заказ успешно оформлен!")
    }
  };

  return (
    <div className="h-[calc(100vh-6rem)] md:h-[calc(100vh-9rem)] flex flex-col text-blueBSTU lg:flex-row">
      {/* PRODUCTS CONTAINER */}
      <div className="h-1/2 p-4 flex flex-col justify-center overflow-scroll lg:h-full lg:w-2/3 2xl:w-1/2 lg:px-20 xl:px-40">
        {/* SINGLE ITEM */}
        {products.map((item) => (
          <div className="flex items-center justify-between mb-4" key={item.id}>
            {item.img && (
              <Image src={item.img} alt="" width={100} height={100} />
            )}
            <div className="">
              <h1 className="uppercase text-xl font-bold">
                {item.title} x{item.quantity}
              </h1>
              <span>{item.optionTitle}</span>
            </div>
            <h2 className="font-bold">{item.price} ₽</h2>
            <span
              className="cursor-pointer"
              onClick={() => removeFromCart(item)}
            >
              X
            </span>
          </div>
        ))}
      </div>
      {/* PAYMENT CONTAINER */}
      <div className="h-1/2 p-4 bg-verySkyBlue flex flex-col gap-4 justify-center lg:h-full lg:w-1/3 2xl:w-1/2 lg:px-20 xl:px-40 2xl:text-xl 2xl:gap-6">
        <div className="flex justify-between">
          <span className="">Всего ({totalItems} товар(а))</span>
          <span className="">{totalPrice} ₽</span>
        </div>
        <div className="flex justify-between">
          <span className="">Сервесный сбор</span>
          <span className="text-green-500">Бесплатно!</span>
        </div>
        <div className="flex justify-between">
          <span className="">Доставка</span>
          <span className="text-green-500">Бесплатно!</span>
        </div>
        <hr className="my-2" />
        <div className="flex justify-between">
          <span className="">Итого: </span>
          <span className="font-bold">{totalPrice} ₽</span>
        </div>
        <button
          className="bg-blueBSTU text-white p-3 rounded-md  self-end"
          onClick={handleCheckout}
        >
          ОФОРМИТЬ
        </button>
      </div>
    </div>
  );
};

export default CartPage;