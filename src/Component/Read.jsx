import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deleteUser, showUser } from './Redux/userDetailSlice'
import UserModel from './UserModel'
import UpdateDetail from './UpdateDetail'
import { Link } from 'react-router'
function Read() {
    const dispatch=useDispatch()
    const {user,loading,searchData}=useSelector((state)=>state.app)
 
    const [id,setID]=useState()
    const [show,setShow]=useState(false)

    

    useEffect(()=>{
        dispatch(showUser())
        
    },[])
  return (
    
   <>
   {show && <UserModel id={id} show={show} setShow={setShow}/>}
   {
    user && user.filter((ele)=>{
        if(searchData.length==0){
            return ele;
        }
        else{
            return ele.name.toLowerCase().includes(searchData.toLowerCase())
        }
    })
    .map((item)=>(
        
<div key={item.id}  className="max-w-sm mx-auto text-black mt-4 mb-4 bg-red-400 shadow-lg rounded-lg p-6 border flex flex-col justify-center items-center border-gray-200">
      <h2 className="text-xl font-semibold text-gray-800 mb-2">{item.name}</h2>
      <p className="text-gray-600"><span className="font-medium">Age:</span> {item.age}</p>
      <p className="text-gray-600"><span className="font-medium">Email:</span> {item.email}</p>
     <div className='flex gap-3 mt-2 '>
        <span><button className='cursor-pointer' onClick={()=>[setID(item.id),setShow(!show)]}>View</button></span>

        <Link to={`/edit/${item.id}`}> <span><button className='cursor-pointer'>Edit</button></span> </Link>
       
        <span><button  className='cursor-pointer' onClick={()=>dispatch(deleteUser(item.id))}>Delete</button></span>
     </div>
    </div>
    )
     
    )
   }
   </>
  )
}

export default Read