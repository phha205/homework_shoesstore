import React from 'react'

export default class ProductItem extends React.Component {
  handleClick = () => {
    const { item, setStateModal } = this.props
    setStateModal(item)
  }

  render() {
    const { item } = this.props
    return (
      <div className="card h-100 shadow-sm">
        <div className="p-3 d-flex justify-content-center align-items-center" style={{height:"220px"}}>
          <img src={item.image} alt={item.name} className="img-fluid" style={{maxHeight:"200px", objectFit:"contain"}} />
        </div>
        <div className="card-body d-flex flex-column">
          <h6 className="fw-semibold mb-1">{item.name}</h6>
          <div className="text-muted mb-3">{item.price} $</div>
          <button className="btn btn-dark mt-auto" onClick={this.handleClick}>
            add to carts <i className="bi bi-cart3 ms-1"></i>
          </button>
        </div>
      </div>
    )
  }
}
