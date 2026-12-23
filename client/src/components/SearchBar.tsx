interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  shown: number;
  total: number;
}

export default function SearchBar({ value, onChange, shown, total }: SearchBarProps) {
  return (
    <div className="search-bar">
      <label htmlFor="station-search">Поиск по станции</label>
      <input
        id="station-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Введите название станции"
      />
      <span className="search-counter">
        Показано {shown} из {total}
      </span>
    </div>
  );
}
