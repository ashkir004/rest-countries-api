import { getCountries } from "../../data/processData";
import IndexCountryCard from "../UI/IndexCountryCard";
import { NavLink } from 'react-router';
import { useRouteLoaderData } from 'react-router';
import type { CountryDetailed } from '../../types';
    
function Index() {
    const data = useRouteLoaderData('root') as CountryDetailed[];
    const countries = getCountries(data);

    return (
        <div className="flex flex-col items-center p-10 md:p-18">
            <div className="rounded-md grid max-w-max grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-18
            justify-items-stretch

            ">
                {countries.map((country) => (
                    <NavLink key={country.name} to={`/country/${country.name}`} viewTransition>
                        <IndexCountryCard 
                            country={country} 
                        />
                    </NavLink>
                ))}
            </div>
        </div>
    );
}
export default Index;