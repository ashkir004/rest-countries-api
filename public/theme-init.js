(() => {
  try {
    const storedTheme = window.localStorage.getItem("rest-countries-api-theme");
    const theme = ["light", "dark", "system"].includes(storedTheme)
      ? storedTheme
      : "system";
    const resolvedTheme =
      theme === "system"
        ? window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"
        : theme;

    document.documentElement.classList.add(resolvedTheme);
  } catch (error) {
    console.warn("Unable to initialize the stored theme preference.", error);
    document.documentElement.classList.add("light");
  }
})();
