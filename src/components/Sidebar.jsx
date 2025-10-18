import React from 'react'
import { NavLink } from 'react-router-dom'


export default function Sidebar(){
return (
<aside className="sidebar">
<nav className="menu">
<NavLink to="/" className={({isActive})=> isActive? 'menu-item active':'menu-item'}>Dashboard</NavLink>
<NavLink to="/details" className={({isActive})=> isActive? 'menu-item active':'menu-item'}>Detail List</NavLink>
</nav>
</aside>
)
}