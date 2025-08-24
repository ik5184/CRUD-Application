import React from 'react'
import { useSelector } from 'react-redux'
import Navbar from './Component/Navbar';
import CreateForm from './Component/CreateForm';
import { BrowserRouter, Route, Routes } from "react-router";
import Read from './Component/Read';
import UpdateDetail from './Component/UpdateDetail';

function App() {
  const item=useSelector((state)=>state.app)
  
 
  return (
    <>
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path='/' element={<CreateForm/>}/>
      <Route path='/read' element={<Read/>}/>
      <Route path='/edit/:id' element={<UpdateDetail/>}/>
  
    </Routes>
  
    </BrowserRouter>
    </>
  )
}

export default App