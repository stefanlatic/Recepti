import React, { useReducer, useState } from 'react'
import { Outlet } from 'react-router-dom'
import initialRecipes from './fake_data'
import receptiReducer from './reducers/receptiReducer'


function App() {
  const [recepti, dispatch] = useReducer(receptiReducer,initialRecipes)
  
  return (
    <div>
      <Outlet context={{ recepti, dispatch }} />
    </div>
  )
}

export default App