import React from "react";
import { FaWhatsapp } from "react-icons/fa"; // react-icons "react";
import { Link } from "react-router-dom";
import Header from "../HomeComponents/Header";
import Bubble from "../HomeComponents/Bubble";

export default function Navbar() {
  const links = [
    { label: "КАТАЛОГ", to: "/catalog" },
    { label: "ПРИМЕНЕНИЕ", to: "/apply" },
    { label: "РЕЗУЛЬТАТЫ", to: "/results" },
    { label: "О КОМПАНИИ", to: "/company" },
    { label: "СЕРТИФИКАТ (РУ)", to: "/cert" },
    { label: "КОНТАКТЫ", to: "/contacts" }
  ];
// SOmething
  return (
    <div className=" text-gray-700 min-h-screen">
      {/* HEADER */}
      <header className="w-full flex items-center justify-between py-6 px-10 bg-white/40 backdrop-blur-md fixed top-0 left-0 z-50 ">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 border-2 border-gray-600 rounded-lg flex items-center justify-center text-3xl font-bold">
            H
          </div>
          <div>
            <p className="text-xl font-semibold tracking-wide">HYDROGENIUM</p>
            <p className="text-xs text-gray-500 -mt-1">ВОЗВРАЩАЕМ МОЛОДОСТЬ</p>
          </div>
        </div>

        <nav className="hidden md:flex gap-10 text-lg font-medium text-gray-600">
          {links.map((item) => (
            <Link key={item.to} to={item.to} className="hover:text-gray-900">
              {item.label}
            </Link>
          ))}
        </nav>

        <FaWhatsapp className="text-3xl text-green-600" />
      </header>

      <Header />
      <Bubble />

    </div>
  );
}
