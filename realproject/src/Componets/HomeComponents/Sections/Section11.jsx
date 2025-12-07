export function Section11() {
    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-5xl md:text-6xl font-bold mb-6" style={{ color: '#4a86ad' }}>
                            Сертификат
                        </h2>
                        <p className="text-xl text-gray-700 leading-relaxed">
                            Оборудование имеет регистрационное удостоверение (РУ)<br />
                            на медицинское изделие выданное Росздравнадзором в 2024 году
                        </p>
                    </div>
                    <div className="flex justify-center lg:justify-end">
                        <img
                            src="https://optim.tildacdn.com/tild3963-3832-4637-b536-633237303832/-/format/webp/_.png.webp"
                            alt="Регистрационное удостоверение"
                            className="rounded-xl shadow-2xl max-w-full h-auto"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}