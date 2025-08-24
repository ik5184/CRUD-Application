import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router';
import { searchUser } from './Redux/userDetailSlice';
const Navbar = () => {
  const dispatch=useDispatch()
  const allItem=useSelector((state)=>state.app.user)
  const [search,setSearch]=useState("")

  useEffect(()=>{
          dispatch(searchUser(search))
  },[search])

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="/" className="text-xl font-bold text-blue-600">CRUD-Application</a>
          </div>

          
          <div className="md:flex flex-1 justify-center px-4">
            <input onChange={(e)=>setSearch(e.target.value)}
              type="text"
              placeholder="Search..."
              className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Desktop Links */}
          <div className="md:flex space-x-4">
            <Link to="/">CREATE POST</Link>
            <Link to="/read">ALL POST ({allItem.length})</Link>  
          
          </div>

      
        </div>
      </div>

   
    </nav>
  );
};

export default Navbar;
