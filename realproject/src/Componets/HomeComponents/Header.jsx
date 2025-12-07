import { MessageCircle } from "lucide-react";
import Navbar from "../MainComponents/Navbar";



const Header = () => {
    return (
        <section className="mt-40 p-40 flex flex-col  relative overflow-hidden">

            <h1 className="text-6xl font-light ">HYDROGENIUM</h1>

            <p className="mt-6 text-2xl text-gray-700 font-light max-w-4xl ">
                Водородные генераторы для профессиональной терапии
            </p>

            <p className="mt-10 text-3xl font-semibold">
                Возвращаем молодость <span className="font-light text-gray-700">и укрепляем</span>
            </p>

            <p className="mt-2 text-2xl max-w-3xl  font-medium">
                здоровье <span className="font-bold">инновационным способом</span>
            </p>

            <div className="mt-14 flex ">
                <a href="#" className="px-12 py-5 bg-[#3a7ca5] text-white text-xl rounded-full shadow-lg hover:bg-[#2f6790] transition">
                    НАПИСАТЬ В WHATSAPP
                </a>
            </div>
        </section>
    );
};

export default Header;