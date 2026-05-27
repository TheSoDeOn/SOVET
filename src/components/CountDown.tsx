"use client"

import React, { useState, useEffect } from "react";

const CountDown = () => {
  // Начальное значение delay устанавливается на 0 до первого рендера на клиенте
  const [delay, setDelay] = useState(0);

  useEffect(() => {
    // Разница во времени
    let difference = +new Date(`07/07/2026`) - +new Date();
    setDelay(difference);

    const timer = setInterval(() => {
      setDelay(prevDelay => prevDelay - 1000); // уменьшаем на 1000 мс (или 1 секунда)
    }, 1000);

    // Очистка таймера при размонтировании компонента
    return () => clearInterval(timer);
  }, []); // Пустой массив зависимостей для запуска эффекта только при монтировании компонента

  // Преобразование времени в нужные единицы
  const d = Math.floor(delay / (1000 * 60 * 60 * 24));
  const h = Math.floor((delay / (1000 * 60 * 60)) % 24);
  const m = Math.floor((delay / 1000 / 60) % 60);
  const s = Math.floor((delay / 1000) % 60);

  return (
    <span className="font-bold text-5xl text-white">
      {d} дней {h} : {m} : {s}
    </span>
  );
};

export default CountDown;
