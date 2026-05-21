import { useState } from "react";

export type FilterType = "all" | "students" | "staff" | "favorite";

type Props = {
  onChange: (f: FilterType) => void;
};

export function CharactersFilters({ onChange }: Props) {
  const [active, setActive] = useState<FilterType>("all");

  const handleClick = (f: FilterType) => {
    setActive(f);
    onChange(f);
  };

  const buttonStyle = (f: FilterType) => ({
    padding: "8px 16px",
    margin: "0 4px",
    background: active === f ? "#92400e" : "transparent",
    color: "#fbbf24",
    border: "1px solid #92400e",
    borderRadius: 4,
    cursor: "pointer",
  });

  return (
    <div style={{ textAlign: "center", marginBottom: 20 }}>
      <button style={buttonStyle("all")} onClick={() => handleClick("all")}>
        All Characters
      </button>
      <button style={buttonStyle("students")} onClick={() => handleClick("students")}>
        Students
      </button>
      <button style={buttonStyle("staff")} onClick={() => handleClick("staff")}>
        Staff
      </button>
      <button style={buttonStyle("favorite")} onClick={() => handleClick("favorite")}>
        Favorites
      </button>
    </div>
  );
}
