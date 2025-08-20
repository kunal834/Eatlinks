
import React from "react";
import Image from "next/image";
import Link from "next/link";

import localFont from "next/font/local";
const poppins= localFont({
  src: "./fonts/Poppins-ExtraBold.ttf",
  variable: "--font-poppins",
  subsets: ["latin"],
});


export default function Home() {
  return (
   <main>
    {/* grid grid-cols-2 */}
   <section className="grid grid-cols-2 " >
    <div className="bg-black flex flex-col gap-4 items-center justify-center h-screen">
      <p className={`text-xl text-white font-bold md:text-2xl ${poppins.className}`}>  
      The best URL shortner in the Market 

      </p>
      <p className="px-16 text-white md:block hidden">
        we are the most straightforward URL shortner in the world,Most of the url shortners will ask for your credential
        but we build connection by links.
      </p>
          <div className='flex flex-col md:flex-row gap-4 mt-6'>
            <Link className='bg-white text-black rounded-full cursor-pointer md:px-4 px-5 font-bold ' href="/Shorten"><button > Try Now</button>  </Link>
              <Link  className='bg-white text-black rounded-full cursor-pointer px-5 md:px-4 font-bold ' href="/github"><button href="/github"> Github</button></Link>
             </div>

    </div> 
    <div className="bg-red-200 justify-center relative ">
  <Image fill={true} src={"/link.gif"} alt="relaxed" />
  
  
      
    </div>
   </section>
   </main>
  );
}
