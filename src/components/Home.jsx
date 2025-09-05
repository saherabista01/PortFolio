import React from 'react'
import { FaFacebook } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";
import { IoLogoHtml5 } from "react-icons/io5";
import { FaCss3Alt } from "react-icons/fa";
import { FaReact } from "react-icons/fa";

import { ReactTyped} from "react-typed";



function Home () {
  return (
    <>
    <div name="Home" 
    className='max-w-screen-2xl container mx-auto px-4 md:px-20 my-20'>
        <div className='flex flex-col md:flex-row'>
        <div className='md:w-1/2 mt-12 md:mt-24 space-y-2 order-2 md:order-1 '>
        <span>Welcome to my protfolio</span>
        <div className="flex space-x-1 text-2xl md:text-4xl">
          <h1>Hello, I'm a  </h1>
        {/* <span className='text-red-800 font-bold'> Developer</span> */}
        <ReactTyped
          strings={["Developer", "Programmer"]}
          className='text-red-800 font-bold' 
          typeSpeed={40}
          backspeed={50}
          loop={true}
        />
    
        </div>
        <br />
        <p className="text-md md:text-md text-justify">
         I'm Sahera, a web developer. I focus on building responsive, user-friendly, and modern web application using React, JavaScript, HTML and CSS. My goal is to keep growing as a developer while creating projects that are useful, impactful, and enjoyable for users.</p>
          <br />
          {/* for social media icons */}
          <div className="flex flex-col items-center md:flex-row  justify-between space-y-6 md:space-y-0">
          <div className="space-y-2 ">
            <h1 className="font-bold "> Available on</h1>
           <ul className="flex space-x-4 ">
            <li>
              <a href="https://www.facebook.com/" target="_blank">
              <FaFacebook className="text-2xl hover:scale-110 duration-200 cursor-pointer"/>
          
               </a>
            </li>
           
             <li>
              <a href="https://www.instagram.com/" target="_blank">
             <FaInstagram className="text-2xl hover:scale-110 duration-200 cursor-pointer"/>
              </a>
            </li>
             <li>
               <a href="https://www.twitter.com/" target="_blank">
                <FaTwitter className="text-2xl hover:scale-110 duration-200 cursor-pointer"/>
            </a>
            </li>
             <li>
            <a href="https://www.linkedin.com/" target="_blank">
               <FaLinkedin className="text-2xl hover:scale-110 duration-200 cursor-pointer"/>
            </a>
            </li> 
           
            
         
           
            </ul> 


          </div>
          
          <div className="space-y-2">
            <h1 className="font-bold"> Working On</h1>
           <div className="flex space-x-4 ">
            <br />
           <IoLogoHtml5 className="text-xl md:text-3xl hover:scale-110 duration-200 cursor-pointer" />
           <FaCss3Alt className="text-xl md:text-3xl hover:scale-110 duration-200 cursor-pointer " />
           <FaReact className="text-xl md:text-3xl hover:scale-110 duration-200 cursor-pointer" />


            
         
  
            </div> 
</div>
          </div>
         </div>
        <div className='md:w-1/2 md:ml-48 md:mt:20 mt-8 order-1'>
        <img src="public/image.jpg" className=" md:w-[500px] h-[500px] rounded-full"alt="" />
        </div>
        </div>
    </div>
  
    <hr />
    </>
  )
}

export default Home;
