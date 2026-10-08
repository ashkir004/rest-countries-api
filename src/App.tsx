import { useEffect, useState } from 'react';
import { fetchData } from './data/fetchData.tsx';
import Nav from './components/SiteSections/Nav.tsx';
import Index from './components/SiteSections/Index.tsx';
import type { CountryDetailed } from './types';
import { Route, Routes } from 'react-router/internal/react-server-client';
import DetailedCountry from './components/SiteSections/DetailedCountry.tsx';
import ErrorAlert from './components/UI/ErrorAlert.tsx';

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

            <Routes>
                <Route 
                    path="/"
                    element={
                        error ? <ErrorAlert message={error} /> : <Index data={data} />
                    }/>

                <Route 
                    path="/country/:countryName" 
                    element={<DetailedCountry data={data} />} />
                    
            </Routes>
            
        </main>
    );
}

export default App;