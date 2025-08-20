import React from 'react'
import Link from 'next/link'

const Navbar = () => {
  return (


    
    
    <nav className='flex flex-col md:flex-row gap-2 md:gap-4 items-center justify-between text-white bg-[#424141] px-3  h-22 md:h-14 '>
        <div className="logo font-bold">
            Eatlinks
        </div>
        <ul className='flex gap-4 md:gap-9 justify-center font-semibold'>
            <Link href="/"> <li> Home</li> </Link>
             {/* <Link href="/"> <li> About</li> </Link> */}
             <Link href="/Shorten"> <li> Shorten</li> </Link>
             {/* <Link href="/"> <li> Contact us</li> </Link> */}

             <li className='flex   gap-4 mb-4'>
            <Link  className='bg-white text-black rounded-full cursor-pointer px-6 font-bold md:px-4' href="/Shorten"><button > Try Now</button>  </Link>
              <Link className='bg-white text-black rounded-full cursor-pointer px-6  md:px-4 font-bold' href="/github"><button href="/github"> Github</button></Link>
             </li>
            
        </ul>
    </nav>

  )
}

export default Navbar
