import React from "react";
import java from "../../public/java.png";
import js from "../../public/js.png";
import oracle from "../../public/oracle.png";
import python from "../../public/python.jpeg";
import react from "../../public/react.png";
import vite from "../../public/vite.svg";
import tailwind from "../../public/tailwind.png";

function Portfolio() {
  const projects = [
    { id: 1, logo: java, name: "Java", desc: "Backend development & OOP projects" },
    { id: 2, logo: js, name: "JavaScript", desc: "Dynamic websites and interactive apps" },
    { id: 3, logo: oracle, name: "Oracle", desc: "Database design & management" },
    { id: 4, logo: python, name: "Python", desc: "Automation, AI & data-driven projects" },
    { id: 5, logo: react, name: "React", desc: "Frontend apps with modern UI/UX" },
    { id: 6, logo: vite, name: "Vite", desc: "Lightning fast build tool for development" },
    { id: 7, logo: tailwind, name: "TailwindCSS", desc: "Responsive, modern UI styling" },
  ];

  return (
    <div name="Protfolio" className="max-w-screen-lg mx-auto px-6 py-16">
      <h1 className="text-4xl font-extrabold text-center text-gray-800 mb-12">
        🚀 My Portfolio
      </h1>

      <div className="relative-grid border-l-4 border-indigo-500">
        {projects.map(({ id, logo, name, desc }) => (
          <div key={id} className="mb-10 ml-6">
          
            <span className="absolute-between-grid -right flex items-center justify-center w-8 h-8 bg-full rounded-full ring-4 ring-white cursor-pointer">
              <img src={logo} alt={name} className="w-65 h-10" />
            </span>

         
            <div className="bg-white shadow-md rounded-lg p-6 hover:shadow-xl transition duration-300 cursor-pointer">
              <h2 className="text-xl font-bold text-gray-800">{name}</h2>
              <p className="text-gray-600 mt-2">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Portfolio;
