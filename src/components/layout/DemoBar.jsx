const PREFIX = "sora_";
const KEEP = "sora_theme"; // the light or dark choice is not demo data

// Removes what this visitor saved, then loads the original demo data again.
const resetDemo = () => {
  if (!window.confirm("This clears your changes and restores the original data. Continue?")) return;
  Object.keys(localStorage)
    .filter((key) => key.startsWith(PREFIX) && key !== KEEP)
    .forEach((key) => localStorage.removeItem(key));
  window.location.assign("/");
};

export default function DemoBar() {
  return (
    <aside
      aria-label="Demo version"
      className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 px-4 py-2 text-center text-xs"
      style={{ backgroundColor: "#0b2f2d", color: "#ffffff" }}
    >
      <span>
        <strong>Demo version</strong> · All data is made up, and your changes stay in this browser.
      </span>
      <button type="button" onClick={resetDemo} className="cursor-pointer py-1 font-semibold underline underline-offset-4">
        Reset demo
      </button>
    </aside>
  );
}
