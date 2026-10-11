import { isRouteErrorResponse, useRouteError } from 'react-router';

function RouteError() {
  const error = useRouteError();

  if (isRouteErrorResponse(error)) {
    return (
      <p role="alert" className="p-10 text-center">
        {error.status} {error.statusText || 'Unable to load this page.'}
      </p>
    );
  }

  if (error instanceof Error) {
    return (
      <p role="alert" className="p-10 text-center">
        {error.message}
      </p>
    );
  }

  return (
    <p role="alert" className="p-10 text-center">
      An unknown error occurred.
    </p>
  );
}

export default RouteError;
