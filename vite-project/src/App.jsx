
import CompanyName from './components/CompanyName';
import Description from './components/Description';
import LoginButton from './components/loginButton';
import Card from './components/Card';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import Attendance from './pages/Attendance';
import { Routes, Route } from "react-router-dom";

import './App.css'

function App() {
  return (
    <div className='bg-black w-screen h-screen text-white flex flex-col text-center justify-center'>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <CompanyName />
              <Description />
              <LoginButton />
              <div className='flex px-96 py-4'>
                <Card head='Role-based dashboards' desc='Admin, Mentor, and Student experiences tailored to their needs.' />
                <Card head='Fast and secure access' desc='Encrypted sessions and streamlined navigation.' />
              </div>
            </>
          }
        />

        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/attendance" element={<Attendance />} />
      </Routes>
    </div>
  )
}

export default App