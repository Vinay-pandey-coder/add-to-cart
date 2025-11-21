import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './component/Home'
import Navbar from './component/Navbar'
import About from './component/About'
import Contact from './component/Contact'
import Product from './component/Product'

const App = () => {
    const [count,setCount] = useState(0)
  return (
    <BrowserRouter>
    <Navbar count={count}/>
          <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/about' element={<About/>}/>
            <Route path='/contact' element={<Contact/>}/>
            <Route path='/product' element={<Product setCount={setCount} />}/>
          </Routes>
    </BrowserRouter>
  )
}

export default App