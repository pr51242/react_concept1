import React from 'react'

function ObjectStudnetProps({student}) {
  return (
    <div>
        <div className='card'>
            <h3>{student.name}</h3>
            <h2>{student.name}</h2>
            <p>{student.city}</p>
            <p>{student.course}</p>
        </div>

    </div>
  )
}

export default ObjectStudnetProps