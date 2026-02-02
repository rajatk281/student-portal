import React from 'react'

const Header = ({toggle}) => {
  return (
    <div>
      <button onClick={toggle}>
        Toggle
      </button>
      <div>
        Header
      </div>
    </div>
  )
}

export default Header