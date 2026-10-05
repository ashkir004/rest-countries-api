import { useEffect, useState } from 'react';
import { fetchData } from './data/fetchData.tsx';
import Nav from './components/SiteSections/Nav.tsx';
import Index from './components/SiteSections/Index.tsx';
import type { CountryDetailed } from './types';

function App() {
    const [data, setData] = useState<CountryDetailed[]>([]);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchData()
            .then(setData)
            .catch((fetchError: unknown) => {
                const message = fetchError instanceof Error
                    ? fetchError.message
                    : 'Unable to load country data.';
                setError(message);
            });
    }, []);

    return (
        <main className="flex flex-col">
            <Nav />
            {error ? (
                <p role="alert" className="p-10 text-center">
                    {error}
                </p>
            ) : (
                <Index data={data} />
            )}
        </main>
    );
}

export default App;