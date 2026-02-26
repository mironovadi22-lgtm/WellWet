import { useState } from 'react'
import HeaderComponent from './components/Header'
import CatalogComponent from './components/Catalog'
import FooterComponent from './components/Footer'

function App() {

  return (
    <>
      <div>
        <HeaderComponent />
        <CatalogComponent />
        <FooterComponent />
      </div>
    </>
  )
}

export default App