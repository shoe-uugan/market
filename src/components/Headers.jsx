import { SearchInput } from "./SearchSearch";

export const Header = ({ SearchQuery, SetSearchQuery }) => {
  return (
    <header className="bg-white shadow p-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-gray-800">E-Commerce</h1>
      <SearchInput SearchQuery={SearchQuery} SetSearchQuery={SetSearchQuery} />
      {/* <div className="relative"> */}

      {/* <button className="text-gray-600 hover:text-gray-800">🛒 Cart</button> */}
      {/* </div> */}
    </header>
  );
};
