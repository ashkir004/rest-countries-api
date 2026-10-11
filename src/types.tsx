
export interface Country {
    name: string;
    capital: string | undefined;
    region: string;
    population: number;
    flag: string;
    alpha3Code: string;
}

export interface CountryDetailed extends Country {
    name: string;
    nativeName: string;
    subregion: string;
    topLevelDomain: string[];
    currencies?: { name: string; code: string; symbol: string }[];
    languages?: { name: string; nativeName: string; iso639_1: string; iso639_2: string }[];
    borders?: string[];
    alpha3Code: string;
    flags: {
        svg: string;
        png: string;
    };
}
