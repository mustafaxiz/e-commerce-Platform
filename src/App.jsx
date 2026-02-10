import { useState, useEffect } from 'react'
import { Header, Container, Home, ContactUs, SignIn, SignUp } from "./Components";
import { Dialog, DialogPanel } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import {Route, Routes } from 'react-router-dom';
import ProtectedRoute from "./Routes/ProtectedRoute";
import Profile from "./Components/Profile";
import supabase from './Supabase'



function App() {

  return (
    <>
      <div className="min-h-screen bg-white dark:bg-zinc-900 transition-colors duration-300">
      <Header />
      <Routes>
      <Route path="/" element = {<Home />} />
      <Route path="/Home" element = {<Home />} />
      <Route path="/Container" element = {<Container />} /> 
      <Route path="/ContactUs" element = {<ContactUs />} />
      <Route path="/signIn" element = {<SignIn />} />
      <Route path="/SignUp" element = {<SignUp />} /> 
      <Route path="/Profile" element = { <ProtectedRoute> <Profile /> </ProtectedRoute> } />
      </Routes>
      </div>
    </>
  )
}

export default App
