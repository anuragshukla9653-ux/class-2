import React from 'react'
const card = (props) => {
    return (
    <div className='bg-white border-2 border-rose-800 m-2 h-40 rounded px-5 py-3 w-40 flex items-center justify-center'>
      <h1 className='text-2xl font-semibold'>{props.user}</h1>
    </div>
  )
}

export default card
