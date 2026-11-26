import { cn } from '../../utils';
import { ChevronDown } from 'react-feather';

export default function RegionSelect({
  options,
  value,
  onChange,
  className,
}: {
  options: string[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'bg-surface text-foreground focus-within:ring-surface-muted focus-within:ring-offset-surface relative w-full max-w-md rounded-lg border-none shadow-md focus-within:ring-2 focus-within:ring-offset-2',
        className,
      )}
    >
      <select
        aria-label="Filter by region"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="bg-surface text-foreground w-full appearance-none rounded-md border-none px-4 py-4 pr-10 focus:ring-0 focus:outline-none md:py-6"
      >
        <option value="">Filter by Region</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>

      <ChevronDown
        aria-hidden="true"
        className="text-surface-muted pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 transform"
        size={16}
      />
    </div>
  );
}
