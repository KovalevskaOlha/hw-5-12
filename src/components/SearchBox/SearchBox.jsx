const SearchBox = ({ value, onChange }) => (
  <label className="search">
    Find contacts by name
    <input type="text" value={value} onChange={onChange} />
  </label>
);

export default SearchBox;
