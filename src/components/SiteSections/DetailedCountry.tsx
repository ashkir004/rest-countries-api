import { useParams } from 'react-router';
import Nav from './Nav.tsx';

function DetailedCountry() {
  const { countryName } = useParams();

  return (
    <div>
        <Nav />
      <h1>Detailed Country Page: {countryName}</h1>
      {/* Add your detailed country information here */}
    </div>
  );
}

export default DetailedCountry;