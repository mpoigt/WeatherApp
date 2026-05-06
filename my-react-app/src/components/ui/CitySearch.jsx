const CitySearch = ({ onSearch }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const city = e.target.elements.searchInput.value;
    onSearch(city);
    e.target.reset();
  };

  return (
    <form className="city-search" onSubmit={handleSubmit}>
      <input 
        type="text" 
        name="searchInput"
        placeholder="Введите название города..." 
        className="search-input"
        required
      />
      <button type="submit" className="search-button">Искать</button>
    </form>
  );
};

export default CitySearch;