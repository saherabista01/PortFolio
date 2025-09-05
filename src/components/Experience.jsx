
import React from 'react'
import css from '../../public/css.png';
import html from '../../public/html.png';
import java from '../../public/java.png';
import oracle from '../../public/oracle.png';
import python from '../../public/python.jpeg';
import react from '../../public/react.png';



function Experience () {
    const cardItems =[
        {
        id:1,
        logo:css,
        name:"CSS"
    },
    {
        id:2,
        logo:html,
        name:"HTML"
    },
    {
        id:3,
        logo:java,
        name:"Java"
    },
    {
        id:5,
        logo:oracle,
        name:"Oracle"
    },
    {
        id:6,
        logo:python,
        name:"Python"
    },
    {
        id:6,
        logo:react,
        name:"React"
    }
    ]
  return (
    <div name="Experience"
    className="max-w-screen-2xl container mx-auto px-4 md:px-20 mt-16">
        <div>
            <h1 className="text-3xl font-bold mb-5">Experience</h1>
            <p className="">
                I've more than two years of experience in some of the below technologies.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-7 my-3">
                {cardItems.map(({id,logo,name})=>(
                        <div 
                        className="flex flex-col items-center justify-center border-white-[2px] rounded-full md:w-[200px] md:h-[200px] shadow-md  p-1 cursor-pointer hover:scale-110 duration-300"
                        key={id}>

                            <img src={logo} 
                            className="w-[150px] p-1 rounded-full "
                             alt="" />
                            <div>
                                <div className="">{name}</div>
    
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
      
    </div>
  )
}

export default Experience;
