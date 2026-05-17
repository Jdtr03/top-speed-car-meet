import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import RegisterUser from './pages/RegisterUser'
import VehicleEnrollment from './pages/VehicleEnrollment'
import ParticipantLogin from './pages/ParticipantLogin'
import UserDashboard from './pages/UserDashboard'
import PaymentPage from './pages/PaymentPage'
import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'
import BehaviorPolicyPage from './pages/BehaviorPolicyPage'

export default function App() {
  return (
    <Router>
      <div className="dark bg-background text-on-background min-h-screen overflow-x-hidden">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<RegisterUser />} />
          <Route path="/enroll-vehicle" element={<VehicleEnrollment />} />
          <Route path="/login-participant" element={<ParticipantLogin />} />
          <Route path="/dashboard-user" element={<UserDashboard />} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/login-admin" element={<AdminLogin />} />
          <Route path="/dashboard-admin" element={<AdminDashboard />} />
          <Route path="/politicas" element={<BehaviorPolicyPage />} />
        </Routes>
      </div>
    </Router>
  )
}
