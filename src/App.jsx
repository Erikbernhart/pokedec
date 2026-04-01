import { useState } from "react";
import { pokemons, ALL_TYPES } from "./data/pokemons";
import FilterBar   from "./components/FilterBar";
import PokemonCard from "./components/PokemonCard";

export default function App() {

  // ── State ──────────────────────────────────────────────────────
  const [activeType, setActiveType] = useState("All");
  const [favorites,  setFavorites]  = useState(new Set());
  const [showFavs,   setShowFavs]   = useState(false);

  // ── Derived data (computed from state, no useState needed) ─────
  const visible = pokemons.filter((p) => {
    const typeOk = activeType === "All" || p.type === activeType;
    const favOk  = !showFavs || favorites.has(p.id);
    return typeOk && favOk;
  });

  // ── Event handlers ─────────────────────────────────────────────
  function toggleFavorite(id) {
    setFavorites((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  function handleTypeSelect(type) {
    setActiveType(type);
    setShowFavs(false);   // clear the favs view when switching type
  }

  function handleToggleFavs() {
    setShowFavs((v) => !v);
    setActiveType("All"); // reset type when entering favs view
  }

  // ── Render ─────────────────────────────────────────────────────
  return (
    <div style={{
      minHeight: "100vh",
      background: "#01000456",
      backgroundImage:
        "radial-gradient(ellipse at 20% 10%, #1a0a3a44 0%, transparent 60%)," +
        "radial-gradient(ellipse at 80% 90%, #0a1a3a44 0%, transparent 60%)",
      padding: "36px 24px 60px",
    }}>

      {/* ── Header ── */}
      <div style={{ textAlign: "center", marginBottom: 36 }}>
        <div style={{ fontSize: 13, letterSpacing: 5, color: "#ede4e4", fontFamily: "monospace", marginBottom: 8 }}>
          A React Pokémon Browser
        </div>
        <h1 style={{
          fontSize: "clamp(32px, 6vw, 52px)",
          fontFamily: "Georgia, serif",
          fontWeight: 900,
          color: "#ffffff",
          margin: 0,
      }}>
          Pick Your Poke
        </h1>
        <p style={{ color: "#ede4e4", fontSize: 13, marginTop: 8, fontFamily: "monospace" }}>
          {visible.length} of {pokemons.length} Pokémon shown
        </p>
      </div>

      {/* ── Filter bar ── */}
      <FilterBar
        types={ALL_TYPES}
        activeType={activeType}
        onSelect={handleTypeSelect}
        showFavs={showFavs}
        onToggleFavs={handleToggleFavs}
        favCount={favorites.size}
      />

      {/* ── Grid or empty state ── */}
      {visible.length === 0 ? (
        /* Conditional rendering: show a message when the list is empty */
        <p style={{ textAlign: "center", color: "#444", marginTop: 60, fontFamily: "monospace" }}>
          No Pokémon here. Star some first! ⭐
        </p>
      ) : (
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
          gap: 16,
          maxWidth: 900,
          margin: "0 auto",
        }}>
          {visible.map((pokemon) => (
            <PokemonCard
              key={pokemon.id}
              pokemon={pokemon}
              isFavorite={favorites.has(pokemon.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      )}

    </div>
  );
}


