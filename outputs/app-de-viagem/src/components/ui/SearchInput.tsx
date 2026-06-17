type SearchInputProps = {
  value: string;
  onChange: (value: string) => void;
};

export function SearchInput({ value, onChange }: SearchInputProps) {
  return (
    <label className="search-box">
      <span>Buscar</span>
      <input
        type="search"
        placeholder="ilhas, gelo, deserto..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

