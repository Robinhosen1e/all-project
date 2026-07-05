import React from 'react';
import Link from './Link';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const navData = [
  {
    id: 1,
    name: "Home",
    path: "/home"
  },
  {
    id: 2,
    name: "About",
    path: "/about"
  },
  {
    id: 3,
    name: "Services",
    path: "/services"
  },
  {
    id: 4,
    name: "Blog",
    path: "/blog"
  },
  {
    id: 5,
    name: "Contact",
    path: "/contact"
  }
];

const Navber = () => {

  const [open , setOpen]= useState(false);
  const links =  navData.map(route => <Link key={route.id} route={route}></Link>)


    return (
        <nav className='flex justify-between mx-7 mt-7'>

            <span className='flex items-center' onClick={()=> setOpen(!open)}>
              {
              open ? 
              <X className='md:hidden'></X> : 
                 <Menu className='md:hidden'></Menu>
              }
              <ul className={`md:hidden absolute duration-1000
                 ${open ? 'top-14' : '-top-70'} bg-blue-500`}>
                {links}
              </ul>
              
              <h1 className='ml-4 text-xl md:text-2xl'>IGL GOO</h1>
            </span>

            <ul className='md:flex gap-8 hidden' >
                
            {
              links
            }

            </ul>





            {/* <ul className='flex gap-8 justify-center'>
                {
                    navData.map(route => <li><a href={route.path}>{route.name}</a></li>)
                }
            </ul> */}



            {/* <ul>
                <li><a href="">Home</a></li>
                <li><a href="./about">About</a></li>
                <li><a href="./blog">Blog</a></li>
            </ul> */}

            <button>Get Start</button>
        </nav>
    );
};

export default Navber;