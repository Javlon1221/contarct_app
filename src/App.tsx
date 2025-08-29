import React from 'react'
import { Suspense } from 'react'
import MainRoute from './pages'

const App = () => {
  return (
    <>
      <Suspense fallback={<div>Loading...</div>}>
        <MainRoute />
      </Suspense>
    </>
  )
}

export default App  
