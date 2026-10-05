import { useTheme } from "../ThemeProvider/useTheme";
import type { Theme } from "../ThemeProvider/ThemeProviderTypes";
import { Monitor, Moon, Sun } from "react-feather";

const themeOptions: Array<{
    value: Theme;
    label: string;
    Icon: typeof Sun;
}> = [
    { value: "light", label: "Light Mode", Icon: Sun },
    { value: "dark", label: "Dark Mode", Icon: Moon },
    { value: "system", label: "System Mode", Icon: Monitor },
];

function ModeToggle() {
    const { theme, resolvedTheme, setTheme } = useTheme();

    return (
        <div className="text-foreground flex items-center gap-1 overflow-visible" aria-label="Color theme">
            {themeOptions.map(({ value, label, Icon }, index) => (
                <button
                    key={value}
                    type="button"
                    className={`group relative rounded-md p-2 outline-none transition-colors
                        hover:bg-surface-muted focus-visible:ring-2 focus-visible:ring-foreground
                        ${theme === value ? "bg-surface-muted" : ""}
                        ${theme === "system" && resolvedTheme === value
                            ? "ring-1 ring-foreground"
                            : ""}`}
                    onClick={() => setTheme(value)}
                    aria-label={`Use ${label.toLowerCase()}`}
                    aria-pressed={theme === value}
                    title={label}
                >
                    <Icon aria-hidden="true" size={16} />
                    <span
                        role="tooltip"
                        className={`bg-surface text-foreground border-border pointer-events-none
                            absolute top-full z-50 mt-2 rounded-md border px-2 py-1
                            text-nowrap opacity-0 shadow-lg transition-opacity
                            group-hover:opacity-100 group-focus-visible:opacity-100
                            ${index === 0
                                ? "left-0"
                                : index === themeOptions.length - 1
                                    ? "right-0"
                                    : "left-1/2 -translate-x-1/2"}`}
                    >
                        {label}
                    </span>
                </button>
            ))}
        </div>
    );
}

export default ModeToggle;