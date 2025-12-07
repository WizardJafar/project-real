import AnimatedContent from "../../ReactBits/AnimatedContent";

export default function Section4() {
    const videos = [
        { title: "Водородные ингаляторы", bgImage: "/videos/ingalyatory.jpg" },
        { title: "Водородные капсулы", bgImage: "/videos/capsules.jpg" },
        { title: "Гель NAD+", bgImage: "/videos/nad-gel.jpg" },
    ];

    return (
        <section className="py-16 bg-white">

            {/* Заголовок */}
            <div className="text-center mb-12 px-4">
                <AnimatedContent
                    distance={40}
                    direction="vertical"
                    duration={1}
                    ease="ease-out"
                    initialOpacity={0}
                    animateOpacity={true}
                    delay={0.1}
                    threshold={0.2}
                >
                    <h2 className="text-4xl md:text-5xl font-bold" style={{ color: "#4a86ad" }}>
                        ВИДЕО
                    </h2>
                </AnimatedContent>
            </div>

            {/* Сетка */}
            <div className="
        max-w-7xl mx-auto 
        px-4 sm:px-6 
        grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 
        gap-10
      ">
                {videos.map((video, index) => (
                    <AnimatedContent
                        key={index}
                        distance={80}
                        direction="vertical"
                        duration={1}
                        ease="bounce.out"
                        initialOpacity={0.2}
                        animateOpacity={true}
                        scale={1.05}
                        delay={0.2 * index}
                        threshold={0.15}
                    >
                        <div className="
              group relative rounded-3xl overflow-hidden shadow-xl 
              cursor-pointer transform transition-all duration-300 
              hover:scale-105 hover:shadow-2xl
            ">

                            {/* Обложка */}
                            <div
                                className="
                  aspect-[4/3]
                  bg-cover bg-center relative
                  sm:aspect-[16/10]
                  lg:aspect-[4/3]
                "
                                style={{ backgroundImage: `url(${video.bgImage})` }}
                            >
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div
                                        className="
      rounded-full flex items-center justify-center 
      border-4 border-white/80 backdrop-blur-md
      transition-transform duration-300
      group-hover:scale-110
      w-20 h-20 sm:w-24 sm:h-24
      bg-black/40
    "
                                    >
                                        <svg
                                            className="w-10 h-10 sm:w-12 sm:h-12 text-white ml-1"
                                            fill="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path d="M8 5v14l11-7L8 5z" />
                                        </svg>
                                    </div>
                                </div>


                                {/* Текст */}
                                <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 text-white">
                                    <h3 className="text-xl sm:text-2xl font-bold tracking-wider">HYDROGENIUM</h3>
                                    <p className="text-xs sm:text-sm opacity-90">ВОЗВРАЩАЕМ МОЛОДОСТЬ</p>
                                </div>
                            </div>

                            {/* Название */}
                            <div className="py-5 text-center px-4">
                                <p className="text-base sm:text-lg font-medium text-gray-800">
                                    {video.title}
                                </p>
                            </div>
                        </div>
                    </AnimatedContent>
                ))}
            </div>
        </section>
    );
}
