import React, { useState } from "react";
import { AiOutlineMenu } from "react-icons/ai";
import { IoIosClose } from "react-icons/io";
import {Link} from "react-scroll"

function Navbar () {
    const [menu,setMenu]=useState(false);
    const navItems=[
        {
            id:1,
            text:"Home"

        },
        {
            id:2,
            text:"About"
        },
        {
            id:3,
            text:"Protfolio"
        },
        {
            id:4,
            text:"Contact"
        },
        {
            id:5,
            text:"Experience"
        }
    ]
  return (
    <>
   <div className="w-full h-20 shadow-md fixed top-0 left-0 right-0 bg-white ">
 
  <div className="w-full px-6 flex justify-between items-center h-20">
            <div className="flex space-x-2">
                <img src="public/image.jpg" className="h-18 w-18 rounded-full" alt="" />
                <h1 className="font-semibold text-xl cursor-pointer">Sahera 
                <p className="font-semibold text-sm cursor-pointer">Web Developer</p>
                </h1>
            </div>
            {/* for desktop */}
            <div>
                <ul className="hidden md:flex space-x-8">
                    {navItems.map(({id,text})=>(
                            <li className="hover:scale-105 duration-200 cursor-pointer" key ={id}
                            >
                                <Link to={text}
                                smooth={true}
                                duration={500}
                                offset={-70}
                                activeClass="active"
                                >{text}</Link>
                               
                                </li>
                    ))
                
                    }
                </ul>
               <div onClick={()=> setMenu(!menu)} className="md:hidden">
                {menu ? <IoIosClose size={10} /> : <AiOutlineMenu size={10}/>}
                </div>
            </div>
        </div>
{/* for mobile */}
{
    menu &&(
        <div className="bg-white">
            <ul className="md:hidden flex flex-col h-screen items-center justify-center space-y-3 text-xl">
                 { navItems.map(({id,text})=>(
                  <li 
                  className="hover:scale-105 duration-200 font-semibold cursor-pointer"
                   key ={id}>
                     <Link 
                      onClick={()=> setMenu(!menu)} 
                     to={text}
                     smooth={true}
                     duration={500}
                     offset={-70}
                     activeClass="active"
                     >{text}
                 </Link>
                               
                    </li>
                    ))}
            </ul>
        </div>
            )
}
    </div>
    </>
  )
}

export default Navbar;
