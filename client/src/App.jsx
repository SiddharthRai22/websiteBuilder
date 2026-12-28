import React from 'react'
import {BrowserRouter, Navigate, Route, Routes} from "react-router-dom"
import Home from './pages/Home'
import useGetCurrentUser from './hooks/useGetCurrentUser'
import { useSelector } from 'react-redux'
import Projects from './pages/Projects'
import Generate from './pages/Generate'
import WebsiteEditor from './pages/Editor'
import LiveSite from './pages/LiveSite'
import Pricing from './pages/Pricing'

export const serverUrl = "https://websitebuilder-5.onrender.com"

const App = () => {
  useGetCurrentUser()
  const {userData} = useSelector(state => state.user)
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/projects' element={userData? <Projects/> : <Home/>}/>
      <Route path='/generate' element={userData? <Generate/> : <Home/>}/>
      <Route path='/editor/:id' element={userData? <WebsiteEditor/> : <Home/>}/>
      <Route path='/site/:id' element={<LiveSite/>}/>
      <Route path='/pricing' element={<Pricing/>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App
