import { Routes, Route } from 'react-router-dom'
import Captainlogin from './pages/Captainlogin'
import Captainsignup from './pages/Captainsignup'
import Home from './pages/Home'
import Userlogin from './pages/Userlogin'
import Usersignup from './pages/Usersignup'

function App() {
  return (
    <Routes>
      <Route path='/' element={<Home />}></Route>
      <Route path='/login' element={<Userlogin />}></Route>
      <Route path='/signup' element={<Usersignup />}></Route>
      <Route path='/captain-login' element={<Captainlogin />}></Route>
      <Route path='/captain-signup' element={<Captainsignup />}></Route>
    </Routes>
  )
}

export default App
