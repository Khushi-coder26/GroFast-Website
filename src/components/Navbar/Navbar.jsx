import React, { useEffect, useState } from 'react'
import { BsFillHeartFill } from "react-icons/bs";
import { FaCartShopping } from "react-icons/fa6";
import { IoMdSearch } from "react-icons/io";
import { TbMenu2 } from "react-icons/tb";
import { RxCross2 } from "react-icons/rx";
import { Link } from 'react-router-dom';





const Navbar = () => {

    const [showMenu, setShowMenu] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false)

    const toggleMenu = () => {

        setShowMenu(!showMenu)
    }

    useEffect(()=> {

        const handleScroll = ()=>{

            setIsScrolled(window.scrollY > 10)
        }
        window.addEventListener('scroll',handleScroll)
        return() =>  window.removeEventListener('scroll', handleScroll)

    }, [])

    return (
        <header className={`bg-white fixed top-0 right-0 left-0 z-50 ${isScrolled ? 'drop-shadow-[0_4px_25px_rgba(0,0,0,0.3)]' : ""}`}>
            <nav className='max-w[1400px] mx-auto px-10 md:h-[14vh]:] h-[14vh] flex justify-between items-center'>

                {/* Logo */}
                <Link to="/" className='text font-bold text-4xl'>
                    Gr<span className='text-green-500 uppercase'>o</span>Fast
                </Link>

                {/* Desktop Menu */}
                <ul className='md:flex items-center gap-x-15 hidden'>
                    <li>
                        <a href="#" className='font-semibold tracking-wider text-green-500 hover:text-xl transition-all duration-300'>Home</a>
                    </li>
                    <li>
                        <a href="#" className='font-semibold tracking-wider text-zinc-800  hover:text-green-500 hover:text-xl transition-all duration-300'>About us</a>
                    </li>
                    <li>
                        <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-green-500 hover:text-xl transition-all duration-300'>Process</a>
                    </li>
                    <li>
                        <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-green-500 hover:text-xl transition-all duration-300'>Contact us</a>
                    </li>
                </ul>

                {/* Nav Action */}
                <div className='flex items-center gap-x-5'>

                    {/* Input Field */}
                    <div className='md:flex p-1 border-2 border-green-500 rounded-full hidden'>
                        <input type="text" name='text' id='text' placeholder='Search...' autoComplete='on'
                            className='flex-1 h-[5vh] px-3 focus:outline-none' />
                        <button className='bg-linear-to-b from-green-200 to-green-500 text-white w-10 h-10 flex justify-center items-center rounded-full text-2xl'>
                            <IoMdSearch />
                        </button>
                    </div>

                    <a href="#" className='text-zinc-800 text-2xl'>
                        <BsFillHeartFill />
                    </a>
                    <a href="#" className='text-zinc-800 text-2xl'>
                        <FaCartShopping />
                    </a>

                    {/* Hamburger */}
                    <a
                        href="#"
                        className="relative text-zinc-800 text-3xl md:hidden w-8 h-8 flex justify-center items-center"
                        onClick={toggleMenu}
                    >
                        {/* Hamburger icon */}
                        <span
                            className={`absolute transition-all duration-300 ease-in-out transform ${showMenu
                                    ? "scale-0 rotate-90 opacity-0"
                                    : "scale-100 rotate-0 opacity-100"
                                }`}
                        >
                            <TbMenu2 />
                        </span>

                        {/* Cross icon */}
                        <span
                            className={`absolute transition-all duration-300 ease-in-out transform ${showMenu
                                    ? "scale-100 rotate-0 opacity-100"
                                    : "scale-0 -rotate-90 opacity-0"
                                }`}
                        >
                            <RxCross2 />
                        </span>
                    </a>
                </div>

                {/* Mobile Menu */}
                <ul className={`flex flex-col gap-y-12 bg-green-500/15 backdrop-blur-xl  shadow-xl rounded-xl p-10 items-center gap-x-15 md:hidden absolute top-30 -left-full transform -translate-x-1/2 transition-all duration-500 ${showMenu ? 'left-1/2' : ""}`}>
                    <li>
                        <a href="#" className='font-semibold tracking-wider text-green-600 hover:text-xl transition-all duration-300'>Home</a>
                    </li>
                    <li>
                        <a href="#" className='font-semibold tracking-wider text-zinc-800  hover:text-green-500 hover:text-xl transition-all duration-300'>About us</a>
                    </li>
                    <li>
                        <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-green-500 hover:text-xl transition-all duration-300'>Process</a>
                    </li>
                    <li>
                        <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-green-500 hover:text-xl transition-all duration-300'>Contact us</a>
                    </li>
                    <li className='flex p-1 border-2 border-green-700 rounded-full md:hidden'>
                        <input type="text" name='text' id='text' placeholder='Search...' autoComplete='on'
                            className='flex-1 h-[5vh] px-3 focus:outline-none' />
                        <button className='bg-linear-to-b from-green-200 to-green-500 text-white w-10 h-10 flex justify-center items-center rounded-full text-2xl'>
                            <IoMdSearch />
                        </button>
                    </li>
                </ul>
            </nav>
        </header>
    )
}

export default Navbar