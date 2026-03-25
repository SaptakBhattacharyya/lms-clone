import React from 'react'

function DashboardCard({detail,value}) {
  return (
      <div className='border-1 border-gray-400 w-[400px] h-25 text-2xl text-start rounded-2xl bg-[#121212] py-3'>
        <p className='text-gray-500'>{detail}</p>
        <h1 className='font-bold'>{value}</h1>
      </div>
  )
}

export default DashboardCard
