export function Section13() {
    return (
        <section className="py-20 bg-gradient-to-b from-white to-blue-50">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Только большой логотип — заменяет H1 и слоган */}
                    <div className="flex justify-center lg:justify-start">
                        <img 
                            src="https://static.tildacdn.com/tild6335-6461-4637-a462-626463656261/photo.svg" 
                            alt="Hydrogenium" 
                            className="w-full max-w-sm lg:max-w-md xl:max-w-lg h-auto object-contain drop-shadow-2xl"
                        />
                    </div>

                    {/* Текстовый блок — оставляем как было */}
                    <div>
                        <h2 className="text-5xl md:text-6xl font-bold mb-8" style={{ color: '#4a86ad' }}>
                            О компании
                        </h2>
                        <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                            Наша компания специализируется на продаже оборудования для водородной терапии. Мы предлагаем широкий ассортимент оборудования, включая водородные ингаляторы, водородные генераторы для доставки молекулярного водорода в организм и другие продукты для поддержания здоровья и укрепления иммунитета.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}   