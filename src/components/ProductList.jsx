// src/components/ProductList.jsx
import React from 'react'
import ProductItem from './ProductItem.jsx'

export default class ProductList extends React.Component {
  render() {
    const { productsData = [], setStateModal } = this.props
    return (
      <div className="row g-4">  {/* g-4 = gap 1.5rem */}
        {productsData.map(product => (
          <div key={product.id} className="col-12 col-sm-6 col-lg-4">
            <ProductItem item={product} setStateModal={setStateModal} />
          </div>
        ))}
      </div>
    )
  }
}
