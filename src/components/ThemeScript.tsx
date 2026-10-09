export default function ThemeScript() {
  const script = `
    try {
      var storedTheme = window.localStorage.getItem("marketchain:theme");
      var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      if (storedTheme === "dark" || (!storedTheme && prefersDark)) {
        document.documentElement.classList.add("dark");
      }
    } catch {}
  `;

  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
