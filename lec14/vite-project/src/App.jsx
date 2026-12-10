import { useState } from 'react'
import home from'./components/home'
import about from'./components/about'
import contact from'./components/contact'
import {BrowserRouter, Route, Routes} from 'react-router-dom'


function App() {


  return (
    <BrowserRouter>

    <Routes>
      <Route path ='/' element ={<Home/>}/>
      
    </Routes>

    </BrowserRouter>
    

  )
}

export default App
