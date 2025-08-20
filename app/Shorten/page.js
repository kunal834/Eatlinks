"use client"
import React from 'react'
import { useState } from 'react'
import Link from 'next/link'

const Shorten = () => {

    const [url, seturl] = useState("")
    const [shorturl, setshorturl] = useState("")
   const [generated, setgenerated] = useState("")


   // fetch code generated through postman 
   const generate = () => {
const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");

const raw = JSON.stringify({
  "url": url,
  "shorturl": shorturl
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("/api/generate", requestOptions)
  .then((response) => response.json())
  .then((result) => {
    setgenerated(`${ process.env.NEXT_PUBLIC_HOST}/${shorturl}`)
    seturl("")
    setshorturl("")
    console.log(result)
   alert(result.message)

  }
   )
  .catch((error) => console.error(error));
   }

  return (
    <>

      
      
       <body className='bg-black'> 
        


      <div className='border-2 rounded-xl border-gray-100 bg-[#4A4646] mr-8 mt-8 ml-8'>


          
        <h1 className='text-center text-3xl text-white  font-bold mt-8'>Short your URL</h1>
        
        <div className='flex flex-col'
        >      
        <div className='flex flex-col justify-center gap-5 mt-8 p-4'>
            <div className='flex justify-center'>
            <input onChange={e=>{seturl(e.target.value)}}  className='bg-black text-white px-4 py-2 rounded-full w-1/2' type="" placeholder='Enter your URL'/>
            </div>
            <div className='flex justify-center'>

            <input  onChange={e=>{setshorturl(e.target.value)}}  className='bg-black text-white px-4 py-2 rounded-full w-1/2'  type="" placeholder='Enter your preffered URL  '/>
            </div>
                

        </div>
            <div className='flex justify-center mt-8 mb-8'>

           <button onClick={generate} className='border-2-green-800 p-2 px-4 bg-black outline-0 rounded-full text-white font-bold'> Generate</button>

            </div>

        </div>
      
        {generated && <>
          <div className='flex justify-center text-white'>

          your link  :  <br /> <code> <Link className="font-bold text-white" target="_blank" href={generated}> {generated}</Link></code>
          </div>
         </> }
 
    
      </div>
       </body>

   
       

    </>
  )
}

export default Shorten
