'use client';

import { useState } from "react";

export default function Section8() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [method, setMethod] = useState("Телефон");

  return (
    <section className="py-20 md:py-32 bg-black/80 relative overflow-hidden">
      {/* Фоновое изображение */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40"
        style={{ backgroundImage: "url('/demo-bg.jpg')" }} // положи своё фото в public/demo-bg.jpg
      />

      <div className="relative max-w-7xl mx-auto px-6 text-center text-white">
        {/* Заголовок */}
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-16 leading-tight">
          Бесплатный демопоказ аппарата<br />
          и консультация
        </h2>

        {/* Форма */}
        <form className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Имя */}
            <div>
              <label className="block text-sm md:text-base font-medium mb-2 text-gray-300">
                Ваше имя
                <br />
                <span className="text-xs text-gray-500">Как к вам обращаться</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Иван Смирнов"
                className="w-full px-6 py-4 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-[#4a86ad] transition"
              />
            </div>

            {/* Контакт */}
            <div>
              <label className="block text-sm md:text-base font-medium mb-2 text-gray-300">
                Ваш контакт
                <br />
                <span className="text-xs text-gray-500">Телефон, email или ник</span>
              </label>
              <input
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="@name_123"
                className="w-full px-6 py-4 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-[#4a86ad] transition"
              />
            </div>

            {/* Способ связи */}
            <div>
              <label className="block text-sm md:text-base font-medium mb-2 text-gray-300">
                Как с вами связаться?
                <br />
                <span className="text-xs text-gray-500">Удобный вид связи</span>
              </label>
              <select
                value={method}
                onChange={(e) => setMethod(e.target.value)}
                className="w-full px-6 py-4 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white focus:outline-none focus:border-[#4a86ad] transition appearance-none cursor-pointer"
              >
                <option className="bg-gray-900">Телефон</option>
                <option className="bg-gray-900">WhatsApp</option>
                <option className="bg-gray-900">Telegram</option>
                <option className="bg-gray-900">Email</option>
              </select>
            </div>
          </div>

          {/* Кнопка */}
          <button
            type="submit"
            className="px-12 py-5 rounded-full text-lg md:text-xl font-semibold text-white shadow-xl hover:shadow-2xl transition-all duration-300"
            style={{ backgroundColor: '#4a86ad' }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#3d7394'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#4a86ad'}
          >
            ОТПРАВИТЬ
          </button>
        </form>

        {/* Подпись */}
        <p className="mt-10 text-sm md:text-base text-gray-400 max-w-3xl mx-auto leading-relaxed">
          Нажимая на кнопку «Отправить», вы даёте согласие на обработку персональных данных и соглашаетесь с политикой конфиденциальности
        </p>
      </div>
    </section>
  );
}