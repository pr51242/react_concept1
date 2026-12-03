
import React from 'react'

function MyButtonFunctionProps() {

  const handleClick = () => {
    alert("Button Clicked Successfully!");
  };

  return (
    <div>
      <button
        className='btn btn-primary'
        onClick={handleClick}
      >
        Click Me
      </button>
    </div>
  )
}

export default MyButtonFunctionProps
