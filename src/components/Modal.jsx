import React from 'react'
export default class Modal extends React.Component {
  render() {
    const { content, onClose } = this.props
    if (!content) return null
    const p = content
    return (
      <div className="modal-backdrop-custom" onClick={onClose}>
        <div className="modal-panel" onClick={(e)=>e.stopPropagation()}>
          <div className="modal-header d-flex align-items-center justify-content-between">
            <h5 className="m-0">{p.name}</h5>
            <button className="btn btn-sm btn-outline-secondary" onClick={onClose}>
              <i className="bi bi-x-lg"></i>
            </button>
          </div>
          <div className="modal-body">
            <div className="row g-3 align-items-center">
              <div className="col-md-5 text-center">
                {p.image ? <img src={p.image} alt={p.name} className="img-fluid" /> : null}
              </div>
              <div className="col-md-7">
                <h4 className="mb-2">{p.name}</h4>
                <div className="mb-2 text-muted">${p.price}</div>
                <p className="mb-3">{p.desc}</p>
                <button className="btn btn-dark btn-lg w-100">
                  <i className="bi bi-cart-plus me-2"></i>Add to cart
                </button>
              </div>
            </div>
          </div>
          <div className="modal-footer d-flex justify-content-end">
            <button className="btn btn-outline-secondary" onClick={onClose}>Close</button>
          </div>
        </div>
      </div>
    )
  }
}
