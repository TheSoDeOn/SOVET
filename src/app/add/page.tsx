"use client";

import { useSession } from "next-auth/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

type Inputs = {
  title: string;
  desc: string;
  price: number;
  catSlug: string;
};

type Option = {
  title: string;
  additionalPrice: number;
};

const AddPage = () => {
  const { data: session, status } = useSession();
  const [inputs, setInputs] = useState<Inputs>({
    title: "",
    desc: "",
    price: 0,
    catSlug: "",
  });

  const [option, setOption] = useState<Option>({
    title: "",
    additionalPrice: 0,
  });

  const [options, setOptions] = useState<Option[]>([]);
  const [file, setFile] = useState<File>();

  const router = useRouter();

  if (status === "loading") {
    return <p>Загрузка...</p>;
  }

  if (status === "unauthenticated" || !session?.user.isAdmin) {
    router.push("/");
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setInputs((prev) => {
      return { ...prev, [e.target.name]: e.target.value };
    });
  };
  const changeOption = (e: React.ChangeEvent<HTMLInputElement>) => {
    setOption((prev) => {
      return { ...prev, [e.target.name]: e.target.value };
    });
  };

  const handleChangeImg = (e: React.ChangeEvent<HTMLInputElement>) => {
    const target = e.target as HTMLInputElement;
    const item = (target.files as FileList)[0];
    setFile(item);
  };


  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:3000/api/products", {
        method: "POST",
        body: JSON.stringify({
          img: "/temporary/p10.png",
          ...inputs,
          options,
        }),
      });

      const data = await res.json();

      router.push(`/product/${data.id}`);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="p-4 flex items-center justify-center text-blueBSTU">
      <form onSubmit={handleSubmit} className="flex flex-wrap gap-6">
        <h1 className="text-4xl mb-2 text-gray-700 font-bold">
          Создать новый продукт
        </h1>
        <div className="w-full flex flex-col gap-2 ">
          <label
            className="text-sm cursor-pointer flex gap-4 items-center"
            htmlFor="file"
          >
            <Image src="/file.svg" alt="" width={30} height={20} />
            <span>Загрузить картинку</span>
          </label>
          <input
            type="file"
            onChange={handleChangeImg}
            id="file"
            className="hidden"
          />
        </div>
        <div className="w-full flex flex-col gap-2 ">
          <label className="text-sm">Название</label>
          <input
            className="ring-1 ring-skyBlueBSTU p-4 rounded-sm placeholder:text-blueBSTU outline-none"
            type="text"
            placeholder="Маргарита"
            name="title"
            onChange={handleChange}
          />
        </div>
        <div className="w-full flex flex-col gap-2">
          <label className="text-sm">Описание</label>
          <textarea
            rows={3}
            className="ring-1 ring-skyBlueBSTU p-4 rounded-sm placeholder:text-blueBSTU outline-none"
            placeholder="..."
            name="desc"
            onChange={handleChange}
          />
        </div>
        <div className="w-full flex flex-col gap-2 ">
          <label className="text-sm">Цена</label>
          <input
            className="ring-1 ring-skyBlueBSTU p-4 rounded-sm placeholder:text-blueBSTU outline-none"
            type="number"
            placeholder="999"
            name="price"
            onChange={handleChange}
          />
        </div>
        <div className="w-full flex flex-col gap-2 ">
          <label className="text-sm">Категория</label>
          <input
            className="ring-1 ring-skyBlueBSTU p-4 rounded-sm placeholder:text-blueBSTU outline-none"
            type="text"
            placeholder="pizzas"
            name="catSlug"
            onChange={handleChange}
          />
        </div>
        <div className="w-full flex flex-col gap-2">
          <label className="text-sm">Опции</label>
          <div className="flex">
            <input
              className="ring-1 ring-skyBlueBSTU p-4 rounded-sm placeholder:text-blueBSTU outline-none"
              type="text"
              placeholder="Название"
              name="title"
              onChange={changeOption}
            />
            <input
              className="ring-1 ring-skyBlueBSTU p-4 rounded-sm placeholder:text-blueBSTU outline-none"
              type="number"
              placeholder="Надбавка"
              name="additionalPrice"
              onChange={changeOption}
            />
            <button
              className="bg-gray-500 p-2 text-white"
              onClick={() => setOptions((prev) => [...prev, option])}
            >
              Добавить
            </button>
          </div>
          <div className="flex flex-wrap gap-4 mt-2">
            {options.map((opt) => (
              <div
                key={opt.title}
                className="p-2  rounded-md cursor-pointer bg-gray-200 text-gray-400"
                onClick={() =>
                  setOptions((prev) =>
                    prev.filter((item) => item.title !== opt.title)
                  )
                }
              >
                <span>{opt.title}</span>
                <span className="text-xs"> (+ {opt.additionalPrice} ₽)</span>
              </div>
            ))}
          </div>
        </div>
        <button
          type="submit"
          className="bg-blueBSTU p-4 text-white w-48 rounded-md relative h-14 flex items-center justify-center"
        >
          Подтвердить
        </button>
      </form>
    </div>
  );
};

export default AddPage;