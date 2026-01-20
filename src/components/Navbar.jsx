import React from 'react'
import { NavLink } from 'react-router-dom'
const navItems = [{
    label:'home',
    path:'/'
},
{
    label:'students',
    path:'/student'
}]


function Navbar() {
  return (
    <>
    <div className='flex-center'>
        <div className='w-3/4 ' >
            <ul className='flex justify-around'>
                {navItems.map(items=>(<li key={items.label} className='capitalize text-lg p-2'><NavLink className={({ isActive }) =>
              isActive ? "text-amber-300" : "text-white"}
 to={items.path}  >{items.label}</NavLink></li>))}
            </ul>
        </div>
    </div>
    </>
  )
}

export default Navbar