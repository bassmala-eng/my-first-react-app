import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Layout from './Compounts/Layout/Layout';
import Home from './Compounts/Home/Home';
import Product from './Compounts/Product/Product' 
import Login from './Compounts/Login/Login'   
import Footer from "./Compounts/Footer/Footer";
import NotFound from './Compounts/NotFound/NotFound';


 function App() {
   let pathes = createBrowserRouter([
    {path: "", element:<Layout/>, children:[
      {index: true, element:<Home/>},
      { path:"Home", element:<Home/>},
       { path: "product", element: <Product /> },
       { path: "product/:category", element: <Product /> },
       {path:"Login",element:<Login/> },
       {path: "Footer", element:<Footer/>},
       {path:"*", element:<NotFound/>},

  
    ]}
   ])
   

  return (
    <>
     <RouterProvider  router={pathes}></RouterProvider>
    </>
      
  
  )
}
export default App

