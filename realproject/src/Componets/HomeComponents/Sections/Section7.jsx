'use client';

import { useState } from "react";

export default function Section7() {
  // Добавляем новый таб "procedure" как первый
  const [activeTab, setActiveTab] = useState("procedure"); // ← по умолчанию "процедура"

  const tabs = [
    {
      id: "procedure",
      label: "КАК ПРОХОДИТ ПРОЦЕДУРА?",
      title: "Как проходит процедура?",
      image: "/procedure/general.jpg", // ← твоё общее фото с аппаратом
      description: (
        <>
          Процедура осуществляется путём подачи газообразного водорода в соответствующие аксессуары:
          <br /><br />
          • Носовые канюли<br />
          • Очки<br />
          • Наушники<br />
          • Водородная SPA Маска/Маска для ингаляций
          <br /><br />
          Продолжительность процедуры зависит от потока водорода и составляет от <strong>15 до 45 минут</strong>.
        </>
      ),
    },
    {
      id: "cannula",
      label: "НОСОВЫЕ КАНЮЛИ",
      title: "Носовые канюли",
      image: "/procedure/cannula.jpg",
      description: (
        <>
          Введение водорода осуществляется через дыхательные пути в лёгкие, где в альвеолах водород проникает через альвеолярные мембраны за счёт градиента давления и попадает в системный кровоток по аналогии с кислородом.
          <br /><br />
          Поступивший в кровь водород далее распределяется по организму, где попадает в межклеточное пространство и клетки нашего организма оказывая своё действие.
        </>
      ),
    },
    {
      id: "glasses",
      label: "ОЧКИ",
      title: "Очки",
      image: "/procedure/glasses.jpg",
      description: (
        <>
          Введение водорода осуществляется под повышенным давлением (за счёт плотного прилегания очков).
          <br /><br />
          Водород, свободно проникая через роговицу, оказывает воздействие на все структуры глаза (сетчатку, стекловидное тело, хрусталик, зрительный нерв и т. д.), попадая и в системный кровоток через сосудистую оболочку глаза.
        </>
      ),
    },
    {
      id: "headphones",
      label: "НАУШНИКИ",
      title: "Наушники",
      image: "/procedure/headphones.jpg",
      description: (
        <>
          Введение водорода осуществляется под повышенным давлением (за счёт плотного прилегания вкладышей наушников).
          <br /><br />
          Водород, проникая через наружный слуховой канал и барабанную перепонку, проникает во все структуры органа слуха и равновесия.
        </>
      ),
    },
    {
      id: "mask",
      label: "ВОДОРОДНАЯ SPA МАСКА",
      title: "Водородная SPA Маска",
      image: "/procedure/mask.jpg",
      description: (
        <>
          Введение водорода осуществляется в маску, герметично закрытую от внешней среды силиконовым уплотнителем.
          <br /><br />
          В SPA маске предусмотрена возможность дышать через носовой портал с уплотнителем наружным воздухом, обеспечивая максимальную концентрацию водорода в подмасочном пространстве.
          <br /><br />
          Температурное воздействие и увлажнение обеспечиваемое встроенным нагревательным элементом и парогенератором усиливает проникающую способность водорода и его восстанавливающее действие на структуры кожи лица, улучшая микроциркуляцию и усиливая метаболизм, омолаживая и гидратируя клетки кожи.
        </>
      ),
    },
  ];

  const current = tabs.find(t => t.id === activeTab) || tabs[0];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Табы — теперь с "КАК ПРОХОДИТ ПРОЦЕДУРА?" первым */}
        <div className="flex flex-col md:flex-row justify-center gap-6 md:gap-10 text-lg font-medium pb-4 border-b border-gray-200">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-3 border-b-4 transition-all duration-300 whitespace-nowrap ${
                activeTab === tab.id
                  ? "text-[#4a86ad] border-[#4a86ad]"
                  : "text-gray-500 border-transparent hover:text-[#4a86ad]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Контент */}
        <div className="mt-12 md:mt-20 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Фото */}
          <div className="order-2 lg:order-1">
            <img
              src={current.image}
              alt={current.title}
              className="w-full rounded-2xl shadow-2xl object-cover"
            />
          </div>

          {/* Текст */}
          <div className="order-1 lg:order-2">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8" style={{ color: '#4a86ad' }}>
              {current.title}
            </h2>
            <div className="text-lg text-gray-700 space-y-6 leading-relaxed">
              {current.description}
            </div>
            <button
              className="mt-12 px-10 py-5 rounded-full text-white text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              style={{ backgroundColor: '#4a86ad' }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#3d7394'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#4a86ad'}
            >
              ПОЛУЧИТЬ КОНСУЛЬТАЦИЮ
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}