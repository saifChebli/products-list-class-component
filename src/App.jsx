import React, { Component } from 'react'
import Products from './components/Products'
import Home from './components/Home'
import Navbar from './components/Navbar'
import { BrowserRouter as Router , Route , Routes} from 'react-router-dom'
import ProductDetails from './components/ProductDetails'

class App extends Component {
  render() {
    return (
      <Router>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/products' element={<Products />} />
          <Route path='/product/:id' element={<ProductDetails />} />
        </Routes>
      </Router>
    )
  }
}

export default App