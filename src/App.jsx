import React from 'react'
import Dashboard from './components/Dashboard'
import { BrowserRouter, Routes, Route, Navigate, Link, Outlet, useParams, useNavigate, useLocation } from 'react-router-dom'
import Episodes from './pages/Episodes'
import Home from './pages/Home'
import About from './pages/About'
import Characters from './pages/Characters'
import CharacterDetails from './pages/ChracterDetails'
import Info from './pages/Info'

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path = "/" element={<Navigate to="/dashboard"/>}/>
      <Route path="/dashboard" element={<Dashboard/>}>
        <Route index element={<Home/>} />
        <Route path="about" element={<About />} />
        <Route path = "characters" element={<Characters />} />
        <Route path ="characters/:id" element={<CharacterDetails />}>
          <Route path = "info" element={<Info/>} />
          <Route path = "episodes" element={<Episodes />} />
        </Route>
        </Route>
        
    </Routes>
    </BrowserRouter>
  );
}

export default App