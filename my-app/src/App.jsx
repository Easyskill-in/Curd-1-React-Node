import React, { useEffect } from 'react'
import axios from 'axios'
import AllTask from './AllTask'
import { Route, Routes } from 'react-router-dom'

import './App.css'
const App = () => {
  useEffect(() => {

    async function F() {
      try {

        const res = await axios.get("http://localhost:3000/")
        console.log(res)
      } catch (err) {
        console.log("Error : ", err)
      }
    }
    F()
  }, [])
  return (
    <div>
      <Routes>
        <Route path="/" element={<AllTask />} />
      </Routes>
    </div>
  )
}

export default App
