import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-[dodgerblue] text-white py-4 mt-8">
      <div className="container mx-auto text-center">
        © {new Date().getFullYear()} Barcha huquqlar himoyalangan.
      </div>
    </footer>
  )
}

export default Footer
