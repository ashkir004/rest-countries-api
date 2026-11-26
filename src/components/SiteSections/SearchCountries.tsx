import { cn } from '../../utils';
import { Search } from 'react-feather';

type SearchCountriesProps = {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  className?: string;
};

export default function SearchCountries({
  searchTerm,
  setSearchTerm,
  className,
}: SearchCountriesProps) {
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  return (
    <div
      className={cn(
        `bg-surface text-foreground focus-within:ring-surface-muted focus-within:ring-offset-surface w-full rounded-lg border-none shadow-md focus-within:ring-2 focus-within:ring-offset-2`,
        className,
      )}
    >
      <div className="bg-surface flex items-center px-6 ring-0 outline-none">
        <Search className="text-surface-muted col-start-1 row-start-1 max-w-max" />
        <input
          type="search"
          placeholder="Search for a country..."
          value={searchTerm}
          onChange={handleSearchChange}
          className="bg-surface text-surface-muted placeholder:text-surface-muted col-start-2 row-start-1 w-full rounded-lg border-none px-4 py-4 focus:outline-none focus-visible:ring-0 md:py-6"
        />
      </div>
    </div>
  );
}
