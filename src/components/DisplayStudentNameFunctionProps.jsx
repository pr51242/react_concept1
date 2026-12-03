
import React from 'react'

function DisplayStudentNameFunctionProps({ name, showDetails }) {
  return (
    <div>
      <div className="card p-3">
        <h4>{name}</h4>

        <button
          className='btn btn-success'
          onClick={() => showDetails(name)}
        >
          View Details
        </button>

      </div>
    </div>
  )
}

export default DisplayStudentNameFunctionProps;
