import React from 'react'


function Webmapping(props) {
  return (
    
       <div className='h-[30vh] w-[20vw] b-box rounded-2xl bg-blue-400 '>
            <p className='italic  text-4xl pt-20 ml-3'>{props.title}</p>
            <div className='flex'>
                <h2 className='text-4xl ml-20'>{props.number}</h2>
                <div className='ml-14'>{props.symobl}</div>
            </div>
          </div>
             
   
  )
}

export default Webmapping