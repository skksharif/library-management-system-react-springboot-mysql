import React from 'react'

function Footer() {
  return (
   <>
       <div>
         <footer style={{
        background: '#4f8cff',
        color: 'white',
        textAlign: 'center',
        padding: '18px 0',
        fontSize: 15,
        letterSpacing: 1
      }}>
        &copy; {new Date().getFullYear()} Library Management System. All rights reserved.
      </footer>
       </div>
   
   </>
  )
}

export default Footer
