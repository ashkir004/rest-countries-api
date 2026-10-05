
import ModeToggle from "../UI/ModeToggle";

function Nav() {
    return (
        <nav className="bg-surface text-foreground flex justify-between items-center
            border-b-2 border-b-border/50 px-4 py-6 md:px-10 md:py-6 lg:px-16 lg:py-6">
            <h1 className="lg:text-preset-2 font-extrabold">Where in the world?</h1>
            <ModeToggle />
        </nav>
    );
}

export default Nav;