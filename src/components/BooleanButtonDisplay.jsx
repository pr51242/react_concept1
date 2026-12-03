
import React from 'react'

function BooleanButtonDisplay({ isActive }) {
  return (
    <div className="card p-3 mt-3">

      <h4>Student Status</h4>

      {isActive ? (
        <p className="text-success">Active</p>
      ) : (
        <p className="text-danger">Inactive</p>
      )}

    </div>
  )
}

export default BooleanButtonDisplay;
