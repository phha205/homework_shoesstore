
import React from 'react'
import ProductList from '../components/ProductList.jsx'
import Modal from '../components/Modal.jsx'

export default class ShoesStore extends React.Component {  
  constructor(props) {
    super(props)
    this.state = { productDetail: null }
  }

  setStateModal = (product) => {
    this.setState({ productDetail: product })
  }

  clearModal = () => this.setState({ productDetail: null })

  render() {
    const { products } = this.props
    return (
      <div className="container py-4">
        <h2 className="text-center shoes-title mb-4">Shoes shop</h2>

        <ProductList
          productsData={products}
          setStateModal={this.setStateModal}
        />

        
        <Modal content={this.state.productDetail} onClose={this.clearModal} />
      </div>
    )
  }
}
