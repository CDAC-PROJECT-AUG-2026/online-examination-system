
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from '../pages/Login'
import Signup from '../pages/Signup'

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

      {/* Default URL par login page open hoga */}
      <Route path="/" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}

export default AppRoutes
