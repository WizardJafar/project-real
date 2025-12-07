import React from "react";
import AnimatedContent from "../../ReactBits/AnimatedContent";

const Section2 = () => {
  const products = [
    {
      id: 1,
      model: "HYDROGENIUM 4200",
      description: "Водородный ингалятор с производительностью 2800 мл/мин",
      image:
        "https://optim.tildacdn.com/stor6633-6432-4661-b136-616363623131/-/contain/800x800/center/center/-/format/webp/93553008.png.webp",
    },
    {
      id: 2,
      model: "HYDROGENIUM 6000",
      description: "Водородный ингалятор с производительностью 4000 мл/мин",
      image:
        "https://optim.tildacdn.com/stor6633-6432-4661-b136-616363623131/-/contain/800x800/center/center/-/format/webp/93553008.png.webp",
    },
    {
      id: 3,
      model: "HYDROGENIUM 8400",
      description: "Водородный ингалятор с производительностью 5600 мл/мин",
      image:
        "https://optim.tildacdn.com/stor6633-6432-4661-b136-616363623131/-/contain/800x800/center/center/-/format/webp/93553008.png.webp",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12 px-4 sm:px-6 lg:px-16">
      {/* Заголовок */}
      <header className="max-w-7xl mx-auto mb-12 sm:mb-16">
        <AnimatedContent
          distance={100}
          direction="vertical"
          duration={1}
          ease="power2.out"
          initialOpacity={0}
          animateOpacity
          scale={1.05}
          threshold={0.2}
          delay={0.2}
          once={true}
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center text-[#4a86ad] uppercase tracking-wide mb-8 sm:mb-12">
            Водородные генераторы
          </h1>
        </AnimatedContent>

        {/* Поиск и сортировка */}
        <div className="flex flex-col sm:flex-row justify-end gap-4 mb-8 sm:mb-12">
          <AnimatedContent
            distance={100}
            direction="horizontal"
            duration={1}
            ease="power2.out"
            initialOpacity={0}
            animateOpacity
            scale={1.05}
            threshold={0.2}
            delay={0.3}
            once={true}
          >
            <div className="relative w-full sm:w-64">
              <input
                type="text"
                placeholder="Поиск"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#4a86ad]"
              />
              <svg
                className="absolute right-3 top-3 w-5 h-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </AnimatedContent>

          <AnimatedContent
            distance={100}
            direction="horizontal"
            duration={1}
            ease="power2.out"
            initialOpacity={0}
            animateOpacity
            scale={1.05}
            threshold={0.2}
            delay={0.4}
            once={true}
          >
            <select className="w-full sm:w-auto px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#4a86ad]">
              <option>Цена: по убыванию</option>
              <option>Цена: по возрастанию</option>
              <option>Популярность</option>
            </select>
          </AnimatedContent>
        </div>

        {/* Сетка продуктов */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12">
          {products.map((product, index) => (
            <AnimatedContent
              key={product.id}
              distance={150}
              direction="vertical"
              duration={1.2}
              ease="bounce.out"
              initialOpacity={0.2}
              animateOpacity
              scale={1.05}
              threshold={0.2}
              delay={0.3 * index}
              once={true}
            >
              <div className="group bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl cursor-pointer">
                {/* Фото */}
                <div className="relative bg-white flex items-center justify-center overflow-hidden p-6 sm:p-8">
                  <img
                    src={product.image}
                    alt={product.model}
                    className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                {/* Информация */}
                <div className="p-6 sm:p-8 text-center">
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2 sm:mb-4">
                    {product.model}
                  </h2>
                  <p className="text-gray-600 mb-4 sm:mb-8 leading-relaxed text-sm sm:text-base">
                    {product.description}
                  </p>

                  {/* Кнопки */}
                  <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <button
                      className="px-6 py-2 sm:px-8 sm:py-3 rounded-lg font-semibold uppercase text-sm transition-all shadow-md"
                      style={{ backgroundColor: "#4a86ad", color: "white" }}
                    >
                      Описание
                    </button>

                    <button
                      className="px-6 py-2 sm:px-8 sm:py-3 rounded-lg font-semibold uppercase text-sm border-2 transition-all"
                      style={{ borderColor: "#4a86ad", color: "#4a86ad" }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.backgroundColor = "#4a86ad10")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.backgroundColor = "transparent")
                      }
                    >
                      Заказать
                    </button>
                  </div>
                </div>
              </div>
            </AnimatedContent>
          ))}
        </div>
      </header>

      {/* Плавающая кнопка чата */}
      <AnimatedContent
        distance={50}
        direction="vertical"
        duration={1}
        ease="bounce.out"
        initialOpacity={0}
        animateOpacity
        scale={1.1}
        threshold={0.2}
        delay={0.6}
        once={true}
      >
        <button className="fixed bottom-6 right-6 w-14 h-14 sm:w-16 sm:h-16 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-2xl transition-all hover:scale-110 hover:rotate-12">
          <svg
            className="w-6 h-6 sm:w-8 sm:h-8 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
        </button>
      </AnimatedContent>
    </div>
  );
};

export default Section2;
