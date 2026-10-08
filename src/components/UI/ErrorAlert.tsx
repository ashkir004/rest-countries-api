
function ErrorAlert({ message }: { message: string }) {
    return (
        <p role="alert" className="p-10 text-center">
            {message}
        </p>
    );
}

export default ErrorAlert;