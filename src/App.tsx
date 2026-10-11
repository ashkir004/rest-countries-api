import Nav from './components/SiteSections/Nav.tsx';
import { Outlet } from 'react-router';

export default function App() {

    return (
        <main className="flex flex-col">
            <Nav />
            <Outlet />
        </main>
    );
}