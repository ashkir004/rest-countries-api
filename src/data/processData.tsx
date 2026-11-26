import type { Country, CountryDetailed } from '../types';

export function getCountries(data: CountryDetailed[]): Country[] {
  return data.map((country) => ({
    name: country.name,
    capital: country.capital,
    region: country.region,
    population: country.population,
    flag: country.flag,
    alpha3Code: country.alpha3Code,
  }));
}

export function getRegions(data: CountryDetailed[]): string[] {
  const regions = data.map((country) => country.region);
  return Array.from(new Set(regions)).filter((region) => region !== '');
}

export function getDetailedCountryData(
  data: CountryDetailed[],
  countryName: string,
): CountryDetailed | undefined {
  const country = data.find((country) => country.name === countryName);
  if (!country) {
    return undefined;
  }
  return {
    name: country.name,
    capital: country.capital,
    region: country.region,
    population: country.population,
    flag: country.flag,
    nativeName: country.nativeName,
    subregion: country.subregion,
    topLevelDomain: country.topLevelDomain,
    currencies: country.currencies,
    languages: country.languages,
    borders: country.borders,
    alpha3Code: country.alpha3Code,
    flags: country.flags,
  };
}

export function getBorderCountryNames(data: CountryDetailed[], borderCodes: string[]): string[] {
  return borderCodes
    .map((code) => {
      const borderCountry = data.find((country) => country.alpha3Code === code);
      return borderCountry ? borderCountry.name : '';
    })
    .filter((name) => name !== '');
}
