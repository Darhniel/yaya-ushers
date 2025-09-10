"use client"
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobile, setMobile] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header className={`fixed bg-[#b5b5b6] opacity-80 w-screen py-4 md:py-4 top-0 z-50 shadow ${isScrolled ? "sticky shadow-lg" : ""} transition-all duration-300`}>
            <nav className='w-[90vw] mx-auto flex items-center justify-between'>
                <Link href={"/"} className='flex items-center gap-2'>
                    <Image
                        src={"/logo-main.png"}
                        alt='logo'
                        width={80}
                        height={48}
                    />
                    <span className='uppercase font-bold text-center'>
                        yaya <br />ushers
                    </span>
                </Link>

                <ul className='hidden md:flex gap-12 justify-between items-center font-semibold'>
                    <li className='hover:scale-120'>
                        <Link href={"/"} className='hover:bg-[#ffc55f] px-4 py-2 rounded-sm'>
                            Home
                        </Link>
                    </li>

                    <li className='hover:scale-120'>
                        <Link href={"#event"} className='hover:bg-[#ffc55f] px-4 py-2 rounded-sm'>
                            Events
                        </Link>
                    </li>

                    <li className='hover:scale-120'>
                        <Link href={"#about"} className='hover:bg-[#ffc55f] px-4 py-2 rounded-sm'>
                            About
                        </Link>
                    </li>

                    {/* <li className='hover:scale-120'>
                        <Link href={"/"} className='hover:bg-[#ffc55f] px-4 py-2 rounded-sm'>
                            Home
                        </Link>
                    </li> */}
                </ul>

                <a href={"/"} className='hidden md:inline-block bg-[#ffc55f] p-2 rounded-lg w-28 text-center'>
                    Join Us!
                </a>

                <div className="hamburger-menu flex flex-col items-end md:hidden justify-end">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 min-w-full h-6 cursor-pointer" onClick={() => setMobile(!mobile)}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                    </svg>
                </div>
            </nav>

            <div className={`${mobile ? "" : "hidden"} w-full absolute z-10 bg-[#b5b5b6] opacity-80 md:hidden`}>
                <ul className='flex flex-col md:block flex-1 justify-end items-start text-mb-text-blue uppercase font-bold w-[90vw] mx-auto'>
                    <li className='block w-full cursor-pointer border-b py-2 border-slate-300 md:hover:scale-110'>
                        <Link href={"/"} className='' onClick={() => setMobile(false)}>
                            Home
                        </Link>
                    </li>
                    <li className='block w-full cursor-pointer border-b py-2 border-slate-300 md:hover:scale-110'>
                        <Link href="#about" className={``} onClick={() => setMobile(false)}>
                            Events
                        </Link>
                    </li>
                    <li className="flex items-center w-full border-b py-2 border-slate-300">
                        <Link href="#footer" className={``} onClick={() => setMobile(false)}>
                            About
                        </Link>
                    </li>
                </ul>
            </div>
        </header>
    )
}
