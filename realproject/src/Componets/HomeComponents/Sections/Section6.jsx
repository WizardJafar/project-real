export default function Section6() {
  const products = [
    { id: 1, title: "SUISOMED TS BTL", subtitle: "Водородная чайная станция", image: "/catalog/ts-btl.jpg" },
    { id: 2, title: "LED МАСКА", subtitle: "Трёхдиапазонная маска для лица", image: "/catalog/led-mask.jpg" },
    { id: 3, title: "SUISOMED X3", subtitle: "Водородный декантер", image: "/catalog/x3.jpg" },
    { id: 4, title: "HYDROGENIUM H2 PRO", subtitle: "Генератор водорода премиум", image: "/catalog/h2-pro.jpg" },
    { id: 5, title: "PORTABLE H2", subtitle: "Портативный ингалятор", image: "/catalog/portable.jpg" },
    { id: 6, title: "SPA CAPSULE V01", subtitle: "Вертикальная водородная капсула", image: "/catalog/capsule-v.jpg" },
    { id: 7, title: "H2 WATER BOTTLE", subtitle: "Бутылка-генератор водорода", image: "/catalog/bottle.jpg" },
    { id: 8, title: "NANO MIST", subtitle: "Водородный спрей для лица", image: "/catalog/nano-mist.jpg" },
    { id: 9, title: "H2 FOOT BATH", subtitle: "Водородная ванночка для ног", image: "/catalog/foot-bath.jpg" },
    { id: 10, title: "HYDROGEN INHALER PRO", subtitle: "Профессиональный ингалятор", image: "/catalog/inhaler-pro.jpg" },
    { id: 11, title: "H2 EYE MASK", subtitle: "Водородная маска для глаз", image: "/catalog/eye-mask.jpg" },
    { id: 12, title: "SUISOMED NANO+", subtitle: "Нано-генератор водорода", image: "/catalog/nano-plus.jpg" },
    { id: 13, title: "H2 BATH TABLET", subtitle: "Таблетки для водородной ванны", image: "/catalog/tablet.jpg" },
    { id: 14, title: "HYDROGEN SPA H01", subtitle: "Горизонтальная капсула", image: "/catalog/spa-h01.jpg" },
    { id: 15, title: "H2 INFUSER", subtitle: "Инфузор для воды", image: "/catalog/infuser.jpg" },
    { id: 16, title: "MOBILE H2 STATION", subtitle: "Мобильная водородная станция", image: "/catalog/mobile-station.jpg" },
    { id: 17, title: "H2 BREATHING MASK", subtitle: "Дыхательная маска", image: "/catalog/breathing-mask.jpg" },
    { id: 18, title: "HYDROGENIUM GEL", subtitle: "Гель NAD+ с водородом", image: "/catalog/gel.jpg" },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Заголовок */}
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12" style={{ color: '#4a86ad' }}>
          Каталог водородного оборудования
        </h2>

        {/* Фильтры */}
        <div className="flex flex-wrap justify-center gap-4 mb-10 text-sm font-medium text-gray-600">
          {["ВСЕ", "ГЕНЕРАТОРЫ ВОДОРОДА", "СПА-КАПСУЛЫ", "МОБИЛЬНЫЕ ГЕНЕРАТОРЫ", "АКСЕССУАРЫ", "РАСХОДНЫЕ МАТЕРИАЛЫ"].map((filter) => (
            <button key={filter} className="hover:text-[#4a86ad] transition">
              {filter}
            </button>
          ))}
        </div>

        {/* Поиск и сортировка */}
        <div className="flex justify-end gap-4 mb-12">
          <input
            type="text"
            placeholder="Поиск"
            className="px-5 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-[#4a86ad] w-64"
          />
          <select className="px-5 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-[#4a86ad]">
            <option>Цена: по убыванию</option>
            <option>Цена: по возрастанию</option>
            <option>Новизне</option>
          </select>
        </div>

        {/* Сетка товаров — 1 / 2 / 3 колонки */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
            >
              {/* Изображение */}
              <div className="aspect-[4/3] bg-gray-100 flex items-center justify-center overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-contain hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Контент */}
              <div className="p-8 text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {product.title}
                </h3>
                <p className="text-gray-600 mb-8">
                  {product.subtitle}
                </p>

                {/* Кнопки */}
                <div className="flex justify-center gap-4">
                  <button
                    className="px-8 py-3 rounded-lg font-medium text-white transition hover:opacity-90"
                    style={{ backgroundColor: '#4a86ad' }}
                  >
                    ОПИСАНИЕ
                  </button>
                  <button className="px-8 py-3 rounded-lg font-medium border-2 border-[#4a86ad] text-[#4a86ad] hover:bg-[#4a86ad] hover:text-white transition">
                    ЗАКАЗАТЬ
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}