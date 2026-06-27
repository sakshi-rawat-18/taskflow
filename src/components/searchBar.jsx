const SearchBar = ({ search, setSearch, filter, setFilter }) => {
 
  return (
    <div style={{ marginBottom: "20px" }}>
 
      {/* ── SEARCH INPUT ── */}
      <input
        type="text"
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        // har letter type karne pe setSearch chalega
        // jo TaskList mein search state update karega
        style={{
          padding: "8px",
          width: "100%",
          marginBottom: "10px",
          boxSizing: "border-box"
        }}
      />
 
      {/* ── FILTER BUTTONS ── */}
      <div style={{ display: "flex", gap: "8px" }}>
 
        {/* All button */}
        <button
          onClick={() => setFilter("all")}
          style={{
            padding: "6px 14px",
            cursor: "pointer",
            // active filter ko highlight karo
            backgroundColor: filter === "all" ? "#4f46e5" : "#e5e7eb",
            color: filter === "all" ? "white" : "black",
            border: "none",
            borderRadius: "6px"
          }}
        >
          All
        </button>
 
        {/* Pending button */}
        <button
          onClick={() => setFilter("pending")}
          style={{
            padding: "6px 14px",
            cursor: "pointer",
            backgroundColor: filter === "pending" ? "#4f46e5" : "#e5e7eb",
            color: filter === "pending" ? "white" : "black",
            border: "none",
            borderRadius: "6px"
          }}
        >
          Pending
        </button>
 
        {/* Completed button */}
        <button
          onClick={() => setFilter("completed")}
          style={{
            padding: "6px 14px",
            cursor: "pointer",
            backgroundColor: filter === "completed" ? "#4f46e5" : "#e5e7eb",
            color: filter === "completed" ? "white" : "black",
            border: "none",
            borderRadius: "6px"
          }}
        >
          Completed
        </button>
 
      </div>
    </div>
  );
};
 
export default SearchBar;