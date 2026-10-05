
import url from '/data.json?url';
import type { CountryDetailed } from '../types';

export async function fetchData(): Promise<CountryDetailed[]> {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json();
}