import { Navigate, Route, Routes } from 'react-router-dom'
import { useAuth } from './context/AuthContext.jsx'
import AppLayout from './components/AppLayout.jsx'
import Landing from './pages/Landing.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Home from './pages/Home.jsx'
import Report from './pages/Report.jsx'
import History from './pages/History.jsx'
import ReportDetail from './pages/ReportDetail.jsx'
import Profile from './pages/Profile.jsx'
import AdminQueue from './pages/AdminQueue.jsx'
import AdminReview from './pages/AdminReview.jsx'
import AdminResolved from './pages/AdminResolved.jsx'

function RequireAuth({ children }) {
  const { isAuthenticated } = useAuth()
  if (!isAuthenticated) return <Navigate to="/ingresar" replace />
  return children
}

function RequireRole({ role, children }) {
  const { isAuthenticated, role: currentRole } = useAuth()
  if (!isAuthenticated) return <Navigate to="/ingresar" replace />
  if (currentRole !== role) return <Navigate to="/" replace />
  return children
}

function RootRedirect() {
  const { isAuthenticated, isAdmin } = useAuth()
  if (!isAuthenticated) return <Landing />
  return <Navigate to={isAdmin ? '/admin' : '/inicio'} replace />
}

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<RootRedirect />} />
        <Route path="/ingresar" element={<Login />} />
        <Route path="/registro" element={<Register />} />

        <Route path="/inicio" element={<RequireRole role="citizen"><Home /></RequireRole>} />
        <Route path="/reportar" element={<RequireRole role="citizen"><Report /></RequireRole>} />
        <Route path="/historial" element={<RequireRole role="citizen"><History /></RequireRole>} />
        <Route path="/reporte/:id" element={<RequireAuth><ReportDetail /></RequireAuth>} />

        <Route path="/admin" element={<RequireRole role="admin"><AdminQueue /></RequireRole>} />
        <Route path="/admin/resueltos" element={<RequireRole role="admin"><AdminResolved /></RequireRole>} />
        <Route path="/admin/reporte/:id" element={<RequireRole role="admin"><AdminReview /></RequireRole>} />

        <Route path="/perfil" element={<RequireAuth><Profile /></RequireAuth>} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
