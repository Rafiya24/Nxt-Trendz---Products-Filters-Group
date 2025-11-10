import {BsSearch} from 'react-icons/bs'
import './index.css'

const FiltersGroup = props => {
  const onEnterSearchInput = event => {
    const {enterSearchInput} = props
    if (event.key === 'Enter') {
      enterSearchInput(event.tartget.value)
    }
  }

  const onChangeSearchInput = event => {
    const {changeSearchInput} = props
    changeSearchInput(event.target.value)
  }

  const renderSearchInput = () => {
    const {searchInput} = props
    return (
      <div className="search-container">
        <input
          value={searchInput}
          type="search"
          placeholder="Search"
          className="input"
          onChange={onChangeSearchInput}
          onKeyDown={onEnterSearchInput}
        />
        <BsSearch />
      </div>
    )
  }

  const renderRatingFiltersList = () => {
    const {ratingsList, changeRating} = props

    return ratingsList.map(each => {
      const onClickRating = () => changeRating(each.ratingId)

      return (
        <li key={each.ratingId} onClick={onClickRating}>
          <img
            src={each.imageUrl}
            className="rating-image"
            alt={`rating ${each.ratingId}`}
          />
        </li>
      )
    })
  }

  const renderRatingFilters = () => (
    <>
      <h1 className="head">Rating</h1>
      <ul className="ul">{renderRatingFiltersList()}</ul>
    </>
  )

  const renderCategoriesList = () => {
    const {categoryOptions, changeCategory} = props

    return categoryOptions.map(each => {
      const onClickCategoryItem = () => changeCategory(each.categoryId)

      return (
        <li
          key={each.categoryId}
          className="list-item"
          onClick={onClickCategoryItem}
        >
          <p>{each.name}</p>
        </li>
      )
    })
  }

  const renderProductCategory = () => (
    <>
      <h1 className="head">Category</h1>
      <ul className="ul">{renderCategoriesList()}</ul>
    </>
  )

  const {cleatFilters} = props

  return (
    <div className="filters-group-container">
      {renderSearchInput()}
      {renderProductCategory()}
      {renderRatingFilters()}
      <button
        type="button"
        className="clear-filters-btn"
        onClick={cleatFilters}
      >
        Clear Filters
      </button>
    </div>
  )
}

export default FiltersGroup
