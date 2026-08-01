import { Routes, Route } from 'react-router-dom'
import Captainlogin from './pages/Captainlogin'
import Captainsignup from './pages/Captainsignup'
import Start from './pages/Start'
import Userlogin from './pages/Userlogin'
import Usersignup from './pages/Usersignup'
import Home from './pages/Home'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  return (
    <Routes>
      <Route path='/' element={<Start />}></Route>
      <Route path='/login' element={<Userlogin />}></Route>
      <Route path='/signup' element={<Usersignup />}></Route>
      <Route path='/captain-login' element={<Captainlogin />}></Route>
      <Route path='/captain-signup' element={<Captainsignup />}></Route>
      <Route path='/home' element={
        <ProtectedRoute>
          <Home />
        </ProtectedRoute>
      }></Route>
    </Routes>
  )
}

export default App
