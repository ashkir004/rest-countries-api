import { useParams, useRouteLoaderData } from 'react-router';
import type { CountryDetailed } from '../../types';
import { getDetailedCountryData, getBorderCountryNames } from '../../data/processData';
import { ArrowLeft } from 'react-feather';
import { Link, useNavigate, useLocation } from 'react-router';

function DetailedCountry() {
  const data = useRouteLoaderData('root') as CountryDetailed[];
  const { countryName } = useParams();
  const country = countryName ? getDetailedCountryData(data, countryName) : undefined;
  const borderCountryNames = country?.borders ? getBorderCountryNames(data, country.borders) : [];
  const navigate = useNavigate();
  const location = useLocation();

  function handleBackClick() {
    if (location.key !== 'default') {
      navigate(-1);
    } else {
      navigate('/', { viewTransition: true });
    }
  }

  if (!country) {
    return (
      <main>
        <h1>Country not found: {countryName}</h1>
      </main>
    );
  }

  return (
    <main className="grid grid-cols-1 gap-12 px-2 py-10 md:gap-14 md:px-16 lg:max-h-min lg:grid-cols-[1fr_1fr] lg:gap-16">
      <button
        type="button"
        className="bg-surface text-preset-5 hover:bg-surface-muted/20 flex items-center gap-2 self-start justify-self-start rounded-sm px-6 py-2 font-light shadow-md lg:col-span-2"
        onClick={handleBackClick}
      >
        <ArrowLeft />
        <span>Back</span>
      </button>

      <div className="flex h-64 w-full items-center justify-center overflow-hidden rounded-sm lg:h-96">
        <img
          className="h-full w-full object-contain"
          style={{
            viewTransitionName: 'country-flag',
          }}
          src={country.flags.svg}
          alt={`Flag of ${country.name}`}
        />
      </div>

      <div key={country.alpha3Code} className="country-details flex flex-col gap-6 lg:self-center">
        <h1 className="country-details__title text-preset-2 font-extrabold">{countryName}</h1>
        <div className="country-details__content grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="country-details__section text-preset-5 font-normal">
            <p>
              Native Name: <span className="font-light">{country.nativeName}</span>
            </p>
            <p>
              Population: <span className="font-light">{country.population.toLocaleString()}</span>
            </p>
            <p>
              Region: <span className="font-light">{country.region}</span>
            </p>
            <p>
              Subregion: <span className="font-light">{country.subregion}</span>
            </p>
            <p>
              Capital: <span className="font-light">{country.capital}</span>
            </p>
          </div>
          <div className="country-details__section text-preset-5 font-normal md:ml-auto">
            <p>
              Top Level Domain:{' '}
              <span className="font-light">{country.topLevelDomain.join(', ')}</span>
            </p>
            <p>
              Currencies:{' '}
              <span className="font-light">
                {country.currencies?.map((c) => c.name).join(', ') ?? 'None'}
              </span>
            </p>
            <p>
              Languages:{' '}
              <span className="font-light">{country.languages?.map((l) => l.name).join(', ')}</span>
            </p>
          </div>
          <div className="country-details__section col-span-2 flex flex-col gap-4">
            <h1 className="text-preset-4 font-normal">Border Countries:</h1>
            {country.borders && country.borders.length > 0 ? (
              <ul className="flex flex-wrap gap-2">
                {borderCountryNames.map((border) => (
                  <Link
                    to={`/country/${border}`}
                    key={border}
                    viewTransition
                    className="border-country-link"
                  >
                    <li
                      className="bg-surface text-preset-6 hover:bg-surface-muted/20 rounded-sm px-4 py-2 font-light shadow-md"
                      key={border}
                    >
                      {border}
                    </li>
                  </Link>
                ))}
              </ul>
            ) : (
              <p className="text-preset-6 font-light">No border countries</p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

export default DetailedCountry;
