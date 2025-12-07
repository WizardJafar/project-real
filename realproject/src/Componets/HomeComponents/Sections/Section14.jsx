export default function Section14() {
  return (
    <section className="relative h-screen min-h-[700px] overflow-hidden">
      {/* Реальная Яндекс.Карта на весь фон */}
      <iframe
        src="https://yandex.ru/map-widget/v1/?ll=37.619829%2C55.752944&z=16&pt=37.619829%2C55.752944%2Cpm2dbl~37.619829%2C55.752944%2Corgpm&mode=whatshere&whatshere[point]=37.619829%2C55.752944&whatshere[zoom]=16"
        width="100%"
        height="100%"
        frameBorder="0"
        allowFullScreen
        className="absolute inset-0 w-full h-full"
        title="Яндекс.Карта — Москва, Алтуфьевское шоссе, 27, офис 23"
      ></iframe>

      {/* Затемнённый оверлей + карточка с контактами */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent">
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center">
          <div className="w-full max-w-md bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-10 text-center md:text-left">
            {/* Заголовок */}
            <h2 className="text-4xl md:text-5xl font-bold text-[#4a86ad] mb-8">
              Наши контакты
            </h2>

            {/* WhatsApp */}
            <div className="mb-8">
              <p className="text-lg text-gray-600 mb-2">Написать в WhatsApp</p>
              <a
                href="https://wa.me/74952409121"
                target="_blank"
                rel="noopener noreferrer"
                className="text-2xl font-bold text-green-500 hover:text-green-600 transition"
              >
                +7 (495) 240-91-21
              </a>
            </div>

            {/* Телефон */}
            <div className="mb-8">
              <p className="text-2xl font-bold text-gray-800">
                +7 (495) 240-91-21
              </p>
            </div>

            {/* Email */}
            <div className="mb-8">
              <a
                href="mailto:info@h2genium.ru"
                className="text-xl text-gray-700 hover:text-[#4a86ad] transition underline"
              >
                info@h2genium.ru
              </a>
            </div>

            {/* Адрес */}
            <div className="mb-10">
              <p className="text-lg text-gray-700 leading-relaxed">
                Москва, Алтуфьевское ш. 27 офис 23
              </p>
            </div>

            {/* Иконка WhatsApp снизу */}
            <div className="flex justify-center md:justify-start">
              <a
                href="https://wa.me/74952409121"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block"
              >
                <img src="/whatsapp-icon.svg" alt="WhatsApp" className="w-12 h-12" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}