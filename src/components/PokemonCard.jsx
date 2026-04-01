import StatBar from "./StatBar";
import { TYPE_COLORS } from "../data/pokemons";

// Props: pokemon (object), isFavorite (bool), onToggleFavorite (function)
export default function PokemonCard({ pokemon, isFavorite, onToggleFavorite }) {
  const colors  = TYPE_COLORS[pokemon.type] || TYPE_COLORS.Normal;
  const sprite  = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`;

  return (
    <div style={{
      background: `linear-gradient(145deg, ${colors.bg}, #111)`,
      border: `1px solid ${colors.badge}33`,
      borderRadius: 16,
      padding: "16px 16px 14px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      position: "relative",
      // Conditional box-shadow: glows when favourited
      boxShadow: isFavorite
        ? `0 0 18px ${colors.badge}55`
        : "0 2px 12px #00000066",
      transition: "transform 0.2s, box-shadow 0.2s",
    }}>

      {/* ── Favourite button ── */}
      <button
        onClick={() => onToggleFavorite(pokemon.id)}
        style={{
          position: "absolute", top: 10, right: 10,
          background: "none", border: "none", cursor: "pointer",
          fontSize: 16,
          // Conditional rendering via style: dim the star when not favourited
          filter: isFavorite ? "none" : "grayscale(1) opacity(0.35)",
          transition: "filter 0.2s",
        }}
        title={isFavorite ? "Remove favourite" : "Add favourite"}
      >
        ⭐
      </button>

      {/* ── ID ── */}
      <span style={{ position: "absolute", top: 10, left: 12, fontSize: 10, color: "#060000", fontFamily: "monospace" }}>
        #{String(pokemon.id).padStart(3, "0")}
      </span>

      {/* ── Sprite ── */}
      <img src={sprite} alt={pokemon.name} style={{ width: 80, height: 80, imageRendering: "pixelated", marginTop: 10 }} />

      {/* ── Name ── */}
      <div style={{ fontFamily: "Georgia, serif", fontSize: 18, fontWeight: 700, color: "#fff", marginTop: 4 }}>
        {pokemon.name}
      </div>

      {/* ── Type badge ── */}
      <div style={{
        background: `${colors.badge}22`,
        border: `1px solid ${colors.badge}66`,
        borderRadius: 10, padding: "2px 10px",
        fontSize: 10, fontWeight: 700,
        color: colors.text, marginTop: 6,
        letterSpacing: 1.2, textTransform: "uppercase",
        fontFamily: "monospace",
      }}>
        {pokemon.type}
      </div>

      {/* ── Stats ── */}
      <div style={{ width: "100%", marginTop: 14 }}>
        <StatBar label="HP"  value={pokemon.hp}     max={160} color="#22c55e"     />
        <StatBar label="Attack" value={pokemon.attack}  max={134} color="#5e22c5"  />
      </div>

    </div>
  );
}