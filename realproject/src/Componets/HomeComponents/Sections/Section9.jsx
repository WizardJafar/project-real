export default function Section9() {
    const results = [
        { num: 1, title: "Антиоксидантное действие", desc: "Естественное противодействие оксидативному стрессу и повреждениям им обусловленным (повреждение ДНК, белков и липидов)." },
        { num: 2, title: "Запуск омоложения", desc: "Запуск процессов репарации, регенерации и омоложения" },
        { num: 3, title: "Антифиброз", desc: "Антифиброзное действие" },
        { num: 4, title: "Восстановление", desc: "Восстановление повреждённых клеточных структур, в том числе клеток головного мозга, печени, кожи и т.д." },
        { num: 5, title: "Активизация клеток", desc: "Активизация процессов апоптоза — борьба с «дряхлыми клетками»" },
        { num: 6, title: "Улучшение микроциркуляции", desc: "Глобальное улучшение микроциркуляции в следствии нейтрализации пироксинитрита и активизация аэробного производства энергии." },
        { num: 7, title: "Повышение выносливости", desc: "Повышение толерантности к физическим нагрузкам" },
        { num: 8, title: "Восстановление сил", desc: "Снятие астенического синдрома" },
        { num: 9, title: "Реваскуляризация", desc: "Реваскуляризация — стимулирование неоангиогенеза, в особенности в очагах ишемии" },
        { num: 10, title: "Улучшение обмена веществ", desc: "Интенсификация базального уровня метаболизма" },
        { num: 11, title: "Повышение потребления кислорода", desc: "Повышение потребления кислорода за счёт активизации использования свободных жирных кислот в аэробном производстве энергии" },
        { num: 12, title: "Снижение уровня глюкозы", desc: "Снижение уровней глюкозы, триглицеридов, ЛПНП" },
        { num: 13, title: "Повышение эффективности мозга", desc: "Улучшение когнитивных функций" },
        { num: 14, title: "Омоложение", desc: "Снижение биологического возраста и запуск процессов омоложения." },
    ];

    return (
        <section className="py-20 bg-gradient-to-b from-white to-blue-50">
            <div className="max-w-7xl mx-auto px-6">
                {/* Заголовок */}
                <div className="text-center mb-16">
                    <h2 className="text-5xl md:text-6xl font-bold" style={{ color: '#4a86ad' }}>
                        Результаты<br />воздействие
                    </h2>
                    <p className="mt-6 text-lg text-gray-700 max-w-3xl mx-auto">
                        Водород — естественный для организма газ, запускающий положительные процессы в теле человека.
                    </p>
                </div>

                {/* Сетка карточек — 1 колонка на мобильных, 2 на десктопе */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {results.map((item) => (
                        <div
                            key={item.num}
                            className="flex gap-6 group hover:bg-white hover:shadow-xl rounded-2xl p-6 transition-all duration-300"
                        >
                            {/* Круг с номером */}
                            <div className="flex-shrink-0 w-16 h-16 rounded-full bg-[#4a86ad] text-white flex items-center justify-center text-2xl font-bold shadow-lg group-hover:scale-110 transition-transform duration-300">
                                {item.num}
                            </div>

                            {/* Текст */}
                            <div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                    {item.title}
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {item.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}