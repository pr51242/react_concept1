
import React from 'react'

function ArrayListProps({ technologies }) {
  return (
    <div>
      <ul className='list-group'>
        {technologies.map((tech, index) => (
          <li className='list-group-item' key={index}>
            {tech}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default ArrayListProps
