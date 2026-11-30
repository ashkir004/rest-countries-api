import { getCountries, getRegions } from '../../data/processData';
import IndexCountryCard from '../UI/IndexCountryCard';
import { NavLink } from 'react-router';
import { useRouteLoaderData } from 'react-router';
import type { CountryDetailed } from '../../types';
import SearchCountries from './SearchCountries';
import RegionSelect from './RegionSelect';
import { useState } from 'react';

function Index() {
  const data = useRouteLoaderData('root') as CountryDetailed[];
  const countries = getCountries(data);
  const regions = getRegions(data);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredRegion, setFilteredRegion] = useState('');

  const filteredCountries = countries.filter((country) =>
    country.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const filteredCountriesByRegion = countries.filter(
    (country) => country.region === filteredRegion,
  );

  const finalFilteredCountries =
    filteredRegion === '' ? filteredCountries : filteredCountriesByRegion;

  return (
    <div className="flex flex-col items-center gap-10 p-10 md:p-18">
      <div className="flex w-full flex-col content-stretch justify-between gap-4 md:flex-row">
        <SearchCountries
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          className="flex-2 lg:max-w-lg"
        />

        <RegionSelect
          options={regions}
          value={filteredRegion}
          onChange={setFilteredRegion}
          className="max-w-max flex-1"
        />
      </div>

      <div className="grid max-w-max grid-cols-1 justify-items-stretch gap-10 rounded-md md:grid-cols-2 md:gap-18 lg:grid-cols-4">
        {finalFilteredCountries.map((country, index) => (
          <NavLink
            key={country.name}
            to={`/country/${country.name}`}
            viewTransition
            className="focus-visible:ring-surface-muted rounded-md outline-none focus-visible:ring-2"
          >
            <IndexCountryCard country={country} isFirst={index === 0} />
          </NavLink>
        ))}
      </div>
    </div>
  );
}
export default Index;
