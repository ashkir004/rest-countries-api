
import ModeToggle from "../UI/ModeToggle";
import { Link } from 'react-router';

function Nav() {
    return (
        <nav 
            aria-label="Main Navigation"
            className="bg-surface text-foreground flex justify-between items-center
            border-b-2 border-b-border/50 px-4 py-6 md:px-10 md:py-6 lg:px-16 lg:py-6">
            <Link to="/" className="no-underline" viewTransition>
                <span className="text-preset-5 lg:text-preset-2 font-extrabold">Where in the world?</span>
            </Link>
            <ModeToggle />
        </nav>
    );
}

export default Nav;