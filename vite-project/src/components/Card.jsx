import React from 'react'

function Card(props) {
  return (
       <div className='left border border-gray-100 p-4 m-4 bg-gray-950 rounded-2xl w-1/2 py-15'><h3>{props.head}</h3>
<p>{props.desc}</p></div>
  )
}

export default Card
