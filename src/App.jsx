import { useEffect } from 'react'
import './App.css'
import Home from './pages/home'
import Login from './pages/Login'
import Player from './pages/Player'
import {Routes,Route, useNavigate} from 'react-router-dom'
import { onAuthStateChanged } from 'firebase/auth'
import {auth} from './firebase'
import { ToastContainer, toast } from 'react-toastify';

function App() {
  const navigate = useNavigate();
  useEffect(()=>{
    onAuthStateChanged(auth,async (user)=>{
      if(user){
        console.log("logged In");
        navigate('/');
      }else{
        console.log("Logget out");
        navigate('/login');
      }
    })
  },[])

  return (
    <div>
      <ToastContainer theme='dark' />
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/login' element={<Login/>} />
        <Route path='/player/:id' element={<Player/>} />
      </Routes>        
    </div>
  )
}

export default App
