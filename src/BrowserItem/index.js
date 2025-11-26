import './index.css'

const BrowserItem = props => {
  const { singleItem, deleteId } = props
  const { id, timeAccessed, logoUrl, title, domainUrl } = singleItem

  const onDelete = () => {
    deleteId(id)
  }

  return (
    <li className="list-item">
      <div className="item-container">
        <img src={logoUrl} alt={title} className="logo" />
        <div className="item-details">
          <p className="title">{title}</p>
          <p className="domain">{domainUrl}</p>
        </div>
        <p className="time-accessed">{timeAccessed}</p>
        <button
          className="delete-button"
          onClick={onDelete}
          aria-label="delete"
        >
          <img
            src="https://assets.ccbp.in/frontend/react-js/delete-img.png"
            alt="delete"
          />
        </button>
      </div>
    </li>
  )
}

export default BrowserItem
