import AnimatedContent from "../../ReactBits/AnimatedContent";

export default function Section3() {
    const products = [
        {
            id: 1,
            title: 'HYDROGENIUM SPA H 01',
            description: 'Горизонтальная система для мультимодальной реабилитации',
            image: 'https://optim.tildacdn.com/stor6633-6432-4661-b136-616363623131/-/contain/800x800/center/center/-/format/webp/93553008.png.webp',
            badge: 'СТАНДАРТ ОСНАЩЕНИЕ',
        },
        {
            id: 2,
            title: 'HYDROGENIUM SPA V 01',
            description: 'Вертикальная система для мультимодальной реабилитации',
            image: 'https://optim.tildacdn.com/stor6633-6432-4661-b136-616363623131/-/contain/800x800/center/center/-/format/webp/93553008.png.webp',
            badge: 'СТАНДАРТ ОСНАЩЕНИЕ',
        },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-b from-white to-blue-50">
            {/* Заголовок */}
            <header className="py-10 text-center">
                <AnimatedContent
                    distance={150}
                    direction="vertical"
                    duration={1.2}
                    ease="bounce.out"
                    initialOpacity={0.2}
                    animateOpacity
                    scale={1.1}
                    threshold={0.2}
                >
                    <h1 className="text-5xl font-bold text-[#4a86ad] tracking-wide drop-shadow-sm">
                        ВОДОРОДНЫЕ КАПСУЛЫ
                    </h1>
                </AnimatedContent>
            </header>

            {/* Поиск и сортировка */}
            <div className="max-w-7xl mx-auto px-6 mb-12 flex justify-end gap-4">
                <AnimatedContent
                    distance={100}
                    direction="horizontal"
                    duration={1.1}
                    ease="bounce.out"
                    initialOpacity={0}
                    animateOpacity
                    delay={0.2}
                >
                    <input
                        type="text"
                        placeholder="Поиск"
                        className="px-5 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-[#4a86ad] w-64 shadow-sm"
                    />
                </AnimatedContent>

                <AnimatedContent
                    distance={100}
                    direction="horizontal"
                    reverse={true}
                    duration={1.1}
                    ease="bounce.out"
                    initialOpacity={0}
                    animateOpacity
                    delay={0.3}
                >
                    <select className="px-5 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-[#4a86ad] shadow-sm">
                        <option>Цена: по убыванию</option>
                        <option>Цена: по возрастанию</option>
                        <option>Новизне</option>
                    </select>
                </AnimatedContent>
            </div>

            {/* Карточки товаров */}
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 pb-20">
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
                        <div className="group relative bg-white rounded-2xl shadow-xl overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-2xl hover:-translate-y-3">
                            {/* Бейдж */}
                            <div className="absolute top-6 right-1  z-10">
                                <span className="text-white px-2 py-2 rounded-full text-sm font-medium shadow-lg bg-[#4a86ad]">
                                    {product.badge}
                                </span>
                            </div>

                            {/* Изображение */}
                            <div className="relative overflow-hidden">
                                <img
                                    src={product.image}
                                    alt={product.title}
                                    className="w-full object-contain transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            </div>

                            {/* Контент */}
                            <div className="p-8 text-center">
                                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                                    {product.title}
                                </h3>
                                <p className="text-gray-600 mb-8 leading-relaxed">
                                    {product.description}
                                </p>

                                <div className="flex justify-center gap-4">
                                    <button className="px-8 py-3 bg-[#4a86ad] hover:bg-white text-white border-2 hover:text-[#4a86ad] border-[#4a86ad] font-semibold rounded-md transition-colors shadow-md uppercase text-sm ">
                                        Описание
                                    </button>
                                    <button className="px-8 py-3   text-[#4a86ad] font-semibold border-2 border-[#4a86ad] rounded-md transition-colors uppercase text-sm hover:bg-[#4a86ad] hover:text-white">
                                        Заказать
                                    </button>
                                </div>
                            </div>
                        </div>
                    </AnimatedContent>
                ))}
            </div>

            {/* Плавающая кнопка чата */}

        </div>
    );
}