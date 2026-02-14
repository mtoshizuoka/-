import React, { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import CastApp from './pages/CastApp'
import AdminDashboard from './pages/AdminDashboard'

function App() {
  const [userType, setUserType] = useState(null)

  // ログイン画面コンポーネント
  const LoginPage = () => {
    const handleLogin = (type) => {
      setUserType(type)
    }

    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 flex flex-col items-center justify-center px-6">
        <h1 className="text-5xl font-bold text-slate-800 mb-16 tracking-tight text-center">成績管理システム</h1>
        
        <div className="w-full max-w-md space-y-4">
          <button 
            onClick={() => handleLogin('cast')}
            className="w-full h-14 rounded-2xl bg-slate-700 hover:bg-slate-800 text-white font-semibold text-base shadow-md hover:shadow-lg active:scale-[0.98] transition-all"
          >
            キャストとしてログイン
          </button>

          <button
            onClick={() => handleLogin('admin')}
            className="w-full h-14 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-base shadow-md hover:shadow-lg active:scale-[0.98] transition-all"
          >
            管理者としてログイン
          </button>
        </div>
      </div>
    )
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={!userType ? <LoginPage /> : <Navigate to={userType === 'admin' ? '/admin' : '/cast'} />} />
        <Route path="/cast" element={userType === 'cast' ? <CastApp /> : <Navigate to="/" />} />
        <Route path="/admin" element={userType === 'admin' ? <AdminDashboard /> : <Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
