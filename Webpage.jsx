import React, { useState } from 'react'
import { FaHome } from "react-icons/fa";
import { GrAd } from "react-icons/gr";
import { FaArrowAltCircleRight } from "react-icons/fa";
import { BiAddToQueue } from "react-icons/bi";
import { ImAccessibility } from "react-icons/im";
import { IoLocationSharp } from "react-icons/io5";
import Webmapping from './Webmapping';

const Webpage = () => {
    // let name=prompt("Enter your name")
   


    // const[msg,setmessage]= useState(name)
    // function information()
    // {
    //     setmessage(name)
    // }

   const[count1,setCount1]=useState(26)
   const[count2,setCount2]=useState(25)
    const[count3,setCount3]=useState(15)
     const[count4,setCount4]=useState(10)

   function increment(){
    setCount1(count1+1)
     setCount2(count1+1)
      setCount3(count1+1)
      setCount4(count1+1)   
   }
   function decrement()
   {
    setCount1(count1-1)
    setCount2(count2-1)
    setCount3(count3-1)
    setCount4(count4-1) 
   }
  return (
    <>
    <div className='w-[100vw] h-[100vh]'>
    {/* <div className='bg-blue-900 w-screen h-screen'> */}
    <div className='w-[100vw] h-[10vh] bg-blue-400 ' > 
        <IoLocationSharp size={60} className='ml-20 pt-4'/>
        
        </div> 
        <div className='flex '>
          <div className='w-[5vw] h-[90vh] bg-blue-400  ' > 
             <FaHome size={40} className='ml-4 mb-12'/> 
             <GrAd size={40} className='ml-4 mb-12'/>
             <FaArrowAltCircleRight size={40} className='ml-4 mb-12'/>
             < BiAddToQueue size={40} className='ml-4 mb-12'/>
             <ImAccessibility size={40} className='ml-4 mb-12'/>
         </div> 
            <div className='bg-white w-[95vw] h-[90vh] '>
                <p className=' font-bold w-[50vw] text-4xl mt-25 ml-5'>Hello swathi,</p>
                <p className='font-extralight text-2xl ml-5'>This is what we've got for you today.</p>
                <div className='w-[900px] flex gap-10 justify-end'>
                <button className='w-[100px] h-[5vh] ml-44 bg-blue-600' onClick={increment}>+</button>
                <button className='w-[100px] h-[5vh] ml-44 bg-blue-600' onClick={decrement}>-</button>
               </div>
                   <div className='flex gap-4 mx-25 mt-20'>
                <Webmapping title='Member Onsite' number={count1} symobl={<ImAccessibility size={50}/>} />
                 <Webmapping  title='Unpaid invoices' number={count2} symobl={<ImAccessibility size={50}/>}/>
                  <Webmapping  title='unread messages' number={count3} symobl={<ImAccessibility size={50}/>}/>
                   <Webmapping  title='Your Tickets' number={count4} symobl={<ImAccessibility size={50}/>}/>

             </div>
            </div>
          

      
             </div>
             
              </div>
            
       
   
   
    </>
  )
}

export default Webpage