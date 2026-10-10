import { getCountries } from "../../data/processData";
import IndexCountryCard from "../UI/IndexCountryCard";
import type { CountryDetailed } from "../../types";
import { Link } from 'react-router';

interface IndexProps {
    data: CountryDetailed[];
}
    
function Index({ data }: IndexProps) {
    const countries = getCountries(data);

    return (
        <div className="flex flex-col items-center p-10 md:p-18">
            <div className="rounded-md grid max-w-max grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-18
            justify-items-stretch">
                {countries.map((country) => (
                    <Link key={country.name} to={`/country/${country.name}`}>
                        <IndexCountryCard country={country} />
                    </Link>
                ))}
            </div>
        </div>
    );
}
export default Index;