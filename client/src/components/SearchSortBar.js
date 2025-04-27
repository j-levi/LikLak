//SearchSortBar.js
import './SearchSortBar.css';

export default function SearchSortBar({ search, setSearch, sort, setSort }) {
  return (
    <div className="search-sort">
      <input
        placeholder="Search by title..."
        value={search}
        onChange={e=>setSearch(e.target.value)}
      />
      <select value={sort} onChange={e=>setSort(e.target.value)}>
        <option value="created_at">Newest</option>
        <option value="upvotes">Top</option>
      </select>
    </div>
  );
}
