import React from "react";
import { FaUserGraduate, FaLaptopCode, FaBriefcase, FaAward } from "react-icons/fa";

function About() {
  return (
    <div
      name="About"
      className="max-w-screen-xl container mx-auto px-6 md:px-20 my-20"
    >
     
      <h1 className="text-4xl font-extrabold mb-10 text-center text-gray-800">
        👩‍💻 About Me
      </h1>

      
      <div className="bg-white shadow-lg rounded-2xl p-6 border-l-4 border-indigo-500 mb-12">
        <p className="text-gray-700 leading-relaxed">
          Hello, I'm <span className="font-bold text-indigo-600">Sahera</span>, an IT
          student and aspiring web developer. <br />
          I enjoy solving problems, learning new technologies, and building different projects. <br />
          I’m currently learning and improving my skills in frontend development and looking forward
          for opportunities to apply my knowledge in real-world projects and internships.
        </p>
      </div>

    
      <div className="grid md:grid-cols-2 gap-8">
       
        <div className="p-6 bg-gradient-to-r from-blue-50 to-white shadow-md rounded-xl hover:shadow-xl transition">
          <FaUserGraduate className="text-3xl text-blue-500 mb-3" />
          <h2 className="text-2xl font-semibold mb-2 text-gray-800">Education</h2>
          <p className="text-gray-600">
            Currently studying <strong>Bachelor of Information Technology (BIT)</strong> at{" "}
            <strong>Itahari International College</strong>, where I’ve gained experience in
            programming, web technologies, and databases.
          </p>
        </div>

        
        <div className="p-6 bg-gradient-to-r from-purple-50 to-white shadow-md rounded-xl hover:shadow-xl transition">
          <FaLaptopCode className="text-3xl text-purple-500 mb-3" />
          <h2 className="text-2xl font-semibold mb-2 text-gray-800">Skills</h2>
          <p className="text-gray-600">
            Proficient in <strong>HTML, CSS, TailwindCSS, React, JavaScript, and Python</strong> for
            building responsive projects. Familiar with databases like <strong>MySQL</strong> and tools
            such as GitHub, VS Code, and Figma.
          </p>
        </div>

        
        <div className="p-6 bg-gradient-to-r from-green-50 to-white shadow-md rounded-xl hover:shadow-xl transition">
          <FaBriefcase className="text-3xl text-green-500 mb-3" />
          <h2 className="text-2xl font-semibold mb-2 text-gray-800">Experience</h2>
          <p className="text-gray-600">
           Built personal projects using <strong>React and TailwindCSS</strong> to showcase my skills.
          </p>
        </div>

      
        <div className="p-6 bg-gradient-to-r from-yellow-50 to-white shadow-md rounded-xl hover:shadow-xl transition">
          <FaAward className="text-3xl text-yellow-500 mb-3" />
          <h2 className="text-2xl font-semibold mb-2 text-gray-800">
            Achievements
          </h2>
          <p className="text-gray-600">
             Learning modern tools and frameworks such as <strong>React, TailwindCSS, and Vite</strong> to improve development skills.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
