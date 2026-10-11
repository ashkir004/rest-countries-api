import { getCountries } from '../../data/processData';
import IndexCountryCard from '../UI/IndexCountryCard';
import { NavLink } from 'react-router';
import { useRouteLoaderData } from 'react-router';
import type { CountryDetailed } from '../../types';

function Index() {
  const data = useRouteLoaderData('root') as CountryDetailed[];
  const countries = getCountries(data);

  return (
    <div className="flex flex-col items-center p-10 md:p-18">
      <div className="grid max-w-max grid-cols-1 justify-items-stretch gap-10 rounded-md md:grid-cols-2 md:gap-18 lg:grid-cols-4">
        {countries.map((country) => (
          <NavLink key={country.name} to={`/country/${country.name}`} viewTransition>
            <IndexCountryCard country={country} />
          </NavLink>
        ))}
      </div>
    </div>
  );
}
export default Index;
