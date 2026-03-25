import React from 'react'
import NavBar from '../components/navBar'
import DashboardCard from '../components/DashboardCard'

function Dashboard() {
  const data = localStorage.getItem("user")
  const user = data ? JSON.parse(data) : null

  return (
    <div className='relative'>
      <NavBar />
      <div className='flex justify-evenly absolute bottom-40 inset-x-0 '>
        <DashboardCard detail='University' value={user?.university || "N/A"} />
        <DashboardCard detail='UID' value={user?.uid || "N/A"} />
        <DashboardCard detail='Subjects' value={user?.subjects?.length ?? 0} />

      </div>
    </div>
  )
}

export default Dashboard
