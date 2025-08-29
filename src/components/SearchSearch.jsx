
export const SearchInput = ({ SearchQuery, SetSearchQuery } ) => {
   
  const onChange = (event) => {
    SetSearchQuery(event.target.value)
  
    console.log(SetSearchQuery)
  };

  return (
    <input
      onChange={onChange}
      id="search"
      aria-label="search"
      itemType="Search"
      placeholder="Search"
      className="border-2 rounded-xl pl-3 pr-5"
    />
  );
};
