"use client"

import { OrderType } from "@/types/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";
import { toast } from "react-toastify";

import * as XLSX from "xlsx";

const downloadExcel = (data: OrderType[]) => {
  const formattedData = data.map((order) => ({
    id: order.id,
    date: order.createdAt.toString().slice(0, 10),
    price: order.price,
    products: order.products.map((product) => product.title).join(", "),
    status: order.status,
  }));

  const ws = XLSX.utils.json_to_sheet(formattedData);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Orders");
  XLSX.writeFile(wb, "orders.xlsx");
};


const downloadJson = (data: OrderType[]) => {
  const jsonString = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonString], { type: "application/json" });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "orders.json";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
};

const OrdersPage = () => {

  const { data: session, status } = useSession();

  const router = useRouter();

  if (status === "unauthenticated") {
    router.push("/");
  }

  const { isLoading, error, data } = useQuery({
    queryKey: ["orders"],
    queryFn: () =>
      fetch("http://localhost:3000/api/orders").then((res) => res.json()),
  });

  const queryClient = useQueryClient();
  
  const mutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) => {
      return fetch(`http://localhost:3000/api/orders/${id}`, {
        method:"PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(status),
      });
    },
    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });

  const handleUpdate = (e: React.FormEvent<HTMLFormElement>, id: string) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const input = form.elements[0] as HTMLInputElement;
    const status = input.value;

    mutation.mutate({ id, status });
    toast.success("Статус заказа изменён!")
  };

  if (isLoading || status === "loading") return "Загрузка...";

  return (
    <div className="p-4 lg:px-20 xl:px-40">
    {session?.user.isAdmin && (
      <div className="flex gap-4 mb-4">
        <button
          onClick={() => downloadExcel(data)}
          className="bg-green-500 text-white px-4 py-2 rounded-md"
        >
          Скачать Excel
        </button>
        <button
          onClick={() => downloadJson(data)}
          className="bg-blue-500 text-white px-4 py-2 rounded-md"
        >
          Скачать JSON
        </button>
      </div>
    )}
      <table className="w-full border-separate border-spacing-3">
        <thead>
          <tr className="text-left">
            <th className="hidden md:block">ID</th>
            <th>Дата</th>
            <th>Цена</th>
            <th className="hidden md:block">Товары</th>
            <th>Статус</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item: OrderType) => (
          <tr className={`${item.status !== "Доставлен" && "bg-red-50"}`} key={item.id}>
              <td className="hidden md:block py-6 px-1">{item.id}</td>
              <td className="py-6 px-1">
                {item.createdAt.toString().slice(0, 10)}
              </td>
              <td className="py-6 px-1">{item.price}</td>
              <td className="hidden md:block py-6 px-1">
                {item.products.map(product => (
                  <div key={product.id}>
                    {product.title || ""}
                    <br />
                  </div>
                ))}
              </td>
              {session?.user.isAdmin ? (
                <td>
                  <form
                    className="flex items-center justify-center gap-4"
                    onSubmit={(e) => handleUpdate(e, item.id)}
                  >
                    <input
                      placeholder={item.status}
                      className="p-2 ring-1 ring-blueBSTU rounded-md"
                    />
                    <button className="bg-blueBSTU p-2 rounded-full">
                      <Image src="/edit.png" alt="" width={20} height={20} />
                    </button>
                  </form>
                </td>
              ) : (
                <td className="py-6 px-1">{item.status}</td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OrdersPage;
