import type { Country } from '../../types';
import { cn } from '../../utils';

interface IndexCountryCardProps {
    country: Country;
    className?: string;
}

function IndexCountryCard({ country, className }: IndexCountryCardProps) {

    const baseClasses = `bg-surface flex h-full w-full flex-col
    overflow-hidden rounded-md shadow-md
    `;

    const flagClasses = `flex h-48 w-full shrink-0 items-center justify-center
    overflow-hidden rounded-t-md border-b border-surface-muted/20
    `;

    const bodyClasses = `flex flex-1 flex-col gap-4 md:gap-8 rounded-b-md p-4 justify-start
    `;

    const countryDetailsClasses = `flex flex-col gap-1 md:gap-2 text-preset-6 font-light
    `;

    return (
        <div className={cn('', baseClasses, className)}>
            <div className={cn('', flagClasses)}>
                <img
                    src={country.flag}
                    alt={`${country.name} flag thumbnail`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                    style={{
                        viewTransitionName: 'country-flag',
                    }}
                    />
            </div>
            <div className={cn('', bodyClasses)}>
                <div className="flex flex-col gap-2 md:gap-4">
                    <h2 className="text-preset-3 font-extrabold">{country.name}</h2>
                    <div className={cn('', countryDetailsClasses)}>
                        <p><strong>Population:</strong> {country.population.toLocaleString()}</p>
                        <p><strong>Region:</strong> {country.region}</p>
                        <p><strong>Capital:</strong> {country.capital ? country.capital : 'N/A'}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default IndexCountryCard;