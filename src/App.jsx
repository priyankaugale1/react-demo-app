import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import LoginButton from './Login'
import LogoutButton from './Logout'
import Profile from './Profile'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <LoginButton/>
      <Profile/> */}
      {/* <LogoutButton/> */}
      <h2>Hello World</h2>
      
    </>
  )
}

export default App
