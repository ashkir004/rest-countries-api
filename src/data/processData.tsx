
import type { Country, CountryDetailed } from '../types';

export function getFirstEightCountries(data: CountryDetailed[]): Country[] {
    const firstEightCountries = data.slice(0, 8);
    return firstEightCountries.map((country) => ({
        name: country.name,
        capital: country.capital,
        region: country.region,
        population: country.population,
        flag: country.flag,
    }));
}

// export function getDetailedCountryData(countryName: string): CountryDetailed | undefined {
//     const country = data.find((country) => country.name === countryName);
//     if (!country) {
//         return undefined;
//     }
//     return {
//         name: country.name,
//         capital: country.capital,
//         region: country.region,
//         population: country.population,
//         flag: country.flag,
//         nativeName: country.nativeName,
//         subregion: country.subregion,
//         topLevelDomain: country.topLevelDomain,
//         currencies: country.currencies,
//         languages: country.languages,
//         borders: country.borders,
//     };
// }
