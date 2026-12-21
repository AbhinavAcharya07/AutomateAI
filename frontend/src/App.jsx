import React, { useEffect } from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Login from './pages/login'
import {me} from "./features/auth"
import { useDispatch,useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'
import Home from './pages/Home'
import { setUserData } from './redux/userSlice'

const app = () => {
  const dispatch = useDispatch()
  useEffect(() => {
    const fetch = async ()=>{
      try {
        const data = await me()
        dispatch(setUserData(data))
        console.log(data)
      } catch (error) {
        console.log(error)
      }
    }
    fetch()
  }, []);

  const {userData} = useSelector((state)=>state.user)
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/login" element={userData ? <Navigate to="/" replace /> : <Login />} />
     <Route path="/" element={userData ? <Home />:<Navigate to={"/login"} />} />
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default app