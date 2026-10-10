import type { Country } from '../../types';
import { cn } from '../../utils';

interface IndexCountryCardProps {
    country: Country;
    className?: string;
}

function IndexCountryCard({ country, className }: IndexCountryCardProps) {

    const baseClasses = `bg-surface flex flex-col max-w-max shadow-md rounded-md
    `;

    const flagClasses = `w-full h-full overflow-hidden rounded-t-md
    `;

    const bodyClasses = `flex flex-col gap-4 p-4 rounded-b-md
    `;

    const countryDetailsClasses = `flex flex-col gap-1 text-preset-6 font-light
    `;

    return (
        <div className={cn('', baseClasses, className)}>
            <div className={cn('', flagClasses)}>
                <img 
                    src={country.flag} 
                    alt={`${country.name} flag`} 
                    loading="lazy"
                    className="w-full h-full object-fill" />
            </div>
            <div className={cn('', bodyClasses)}>
                <h2 className="text-preset-3 font-extrabold">{country.name}</h2>
                <div className={cn('', countryDetailsClasses)}>
                    <p><strong>Population:</strong> {country.population.toLocaleString()}</p>
                    <p><strong>Region:</strong> {country.region}</p>
                    <p><strong>Capital:</strong> {country.capital ? country.capital : 'N/A'}</p>
                </div>
            </div>
        </div>
    );
}

export default IndexCountryCard;