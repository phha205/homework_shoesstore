
import React from 'react'

import ShoesStore from './pages/ShoesStore.jsx'

import products from './data/products.js'

export default class App extends React.Component {
  render() {
    return <ShoesStore products={products} />
  }
}
