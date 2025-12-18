import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import About from './Compon/About/About'
import Portfolio from './Compon/About/Portfolio/Portfolio';
import Home from './Compon/About/Home/Home';
import Layout from './Compon/About/Layout/Layout';
import Contact from './Compon/About/Contact/Contact';



function App() {


 const router =  createBrowserRouter([
    {path : "" , element : <Layout/> , children : [
    {path : "/" , element : <Home/>},
    {path : "about" , element : <About/>},
    {path : "portfolio" , element : <Portfolio/>},
    {path : "contact" , element : <Contact/>},
    {path : "*" , element : <div className='bg-danger text-white text-center fw-bold vh-100 pt-5'><h1>Error 404 , This page is Not Found .</h1></div>},
      
    ]}, 
  
  ])




  return (<>


        <RouterProvider router={router}/>
          {/* <Navbar/> */} 




     
    </>
  )
}

export default App
