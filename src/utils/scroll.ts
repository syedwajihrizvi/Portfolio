/** Smoothly scrolls to a section and mirrors it in the URL (e.g. /projects), so links stay shareable. */
export function scrollToSection(id: string, behavior: ScrollBehavior = "smooth") {
  if (id === "top") {
    window.scrollTo({ top: 0, behavior });
    window.history.replaceState(null, "", "/");
    return;
  }
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 72;
  window.scrollTo({ top, behavior });
  window.history.replaceState(null, "", `/${id}`);
}
