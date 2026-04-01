import { TYPE_COLORS } from "../data/pokemons";

// Props: types, activeType, onSelect, showFavs, onToggleFavs, favCount
export default function FilterBar({ types, activeType, onSelect, showFavs, onToggleFavs, favCount }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", marginBottom: 28 }}>

      {/* Render one button per type — this is a LIST */}
      {types.map((type) => {
        const isActive = activeType === type;
        const colors   = TYPE_COLORS[type];  // undefined for "All" — that's fine

        return (
          <button
            key={type}                        // required by React for lists
            onClick={() => onSelect(type)}
            style={{
              padding: "5px 14px", borderRadius: 20,
              fontSize: 12, fontWeight: 700,
              fontFamily: "monospace", letterSpacing: 1,
              cursor: "pointer",
              border:      isActive ? `2px solid ${colors?.badge ?? "#fff"}` : "2px solid #333",
              background:  isActive ? (colors ? `${colors.badge}22` : "#222") : "#0d0d0d",
              color:       isActive ? (colors ? colors.text : "#fff") : "#666",
              transition: "all 0.15s",
            }}
          >
            {type.toUpperCase()}
          </button>
        );
      })}

      {/* Favourites toggle button */}
      <button
        onClick={onToggleFavs}
        style={{
          padding: "5px 14px", borderRadius: 20,
          fontSize: 12, fontWeight: 700,
          fontFamily: "monospace", letterSpacing: 1,
          cursor: "pointer",
          border:     showFavs ? "2px solid #eab308" : "2px solid #333",
          background: showFavs ? "#eab30822" : "#0d0d0d",
          color:      showFavs ? "#fde047"   : "#666",
          transition: "all 0.15s",
        }}
      >
        {/* Conditional rendering: only show the count when > 0 */}
        ⭐ FAVS {favCount > 0 && `(${favCount})`}
      </button>

    </div>
  );
}