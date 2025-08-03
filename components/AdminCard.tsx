import React from 'react'

const AdminCard = ({type}:{type:string}) => {
  return (
    <div className='rounded-2xl odd:bg-[#C3EBFA] even:bg-[#F9D6A5] p-4  shadow-lg flex-1 m-w=[130px]'>
      <div className='flex justify-between gap-2 items-center'>
        <span className="text-[10px] bg-white px-2 py-1 rounded-full text-green-600">2/8/2025</span>
        <p className="text-xs text-white cursor-pointer">view more</p>
      </div>
      <h1 className='text-2xl font-semibold my-4'>1,234</h1>
      <h1 className='capitalize text-sm font-medium text-gray-500'>{type}s</h1>
    </div>
  )
}

export default AdminCard
