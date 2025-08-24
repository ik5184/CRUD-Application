import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router'
import { updateUser } from './Redux/userDetailSlice';

function UpdateDetail() {

    const {id}=useParams();
    const item=useSelector((state)=>state.app.user)
   const dispatch=useDispatch()
    const [userData,setuserData]=useState()
    useEffect(()=>{

        if(id){
         const userData1=item.filter((items)=>items.id===id)

         setuserData(userData1[0])
        }

    },[])

    const handleChange=(e)=>{
        setuserData({...userData,[e.target.name]:e.target.value})
    }
   const handleSubmit=(e)=>{
    e.preventDefault();
    dispatch(updateUser(userData))
   }



  return (


      

    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">User Information Form</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
    
        <div>
          <label className="block text-gray-700">Name</label>
          <input type='text'
          name='name'
           value={userData && userData.name}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-gray-700">Email</label>
          <input
            type="email"
            name="email"
            value={userData && userData.email}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Age */}
        <div>
          <label className="block text-gray-700">Age</label>
          <input
            type="text"
            name="age"
            value={userData && userData.age}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Gender */}
        <div>
          <label className="block text-gray-700">Gender</label>
          <select
            name="gender"
            value={userData && userData.gender}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          >
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            
          </select>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
        >
          Submit
        </button>
      </form>
    </div>
  )
}

export default UpdateDetail