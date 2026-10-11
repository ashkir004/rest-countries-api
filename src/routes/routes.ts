import { createBrowserRouter } from 'react-router';
import { createElement } from 'react';
import App from '../App.tsx';
import Index from '../components/SiteSections/Index.tsx';
import DetailedCountry from '../components/SiteSections/DetailedCountry.tsx';
import { fetchData } from '../data/fetchData.tsx';
import RouteError from '../components/UI/RouteError.tsx';

export const router = createBrowserRouter([
  {
    id: 'root',
    Component: App,
    loader: fetchData,
    errorElement: createElement(RouteError),
    children: [
      {
        index: true,
        Component: Index,
      },
      {
        path: 'country/:countryName',
        Component: DetailedCountry,
      },
    ],
  },
]);
