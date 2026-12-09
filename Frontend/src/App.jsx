//rafce-react arrow function component export
import { Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import About from "./pages/About"
import Service from "./pages/Service"
import Contact from "./pages/Contact"
import Navbar from "./components/Navbar"
import Products from "./pages/Products"
import ProductDetails from "./pages/ProductDetails"
import Task from "./pages/Task"
import Login from "./components/Login"
import Register from "./components/Register"
import AIChat from "./pages/AIChat"
import SocketDemo from "./SocketDemo"
import Chat from "./components/Chat"
const App = () => {
  let name="test"
  return (
    <>
      <Navbar/>
      
      <Routes>
          <Route path="/" Component={Home}/> 
          <Route path="/about" Component={About}/> 
          <Route path="/service" Component={Service}/> 
          <Route path="/contact" Component={Contact}/>
          <Route path="/task" Component={Task}/>
          <Route path="/chat" Component={Chat}/>
          <Route path="/login" Component={Login}/>
          <Route path="/ai" Component={AIChat}/>
          <Route path="/register" Component={Register}/>
          <Route path="/products" Component={Products}/>
          <Route path="/productDetails/:id" Component={ProductDetails}/>
      </Routes>

      {/* <div className="pl-96 text-cyan-300 bg-blue-700 ">App</div> */}
      
     
     
    </>
  )
}
export default App