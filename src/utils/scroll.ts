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

const SHOW_PROJECTS = "show-projects";

/** Scrolls to the projects and picks a filter, from anywhere on the page. */
export function showProjects(filter: string) {
  scrollToSection("projects");
  window.dispatchEvent(new CustomEvent(SHOW_PROJECTS, { detail: filter }));
}

/** Runs `handler` with the filter whenever showProjects is called. Returns a function that stops listening. */
export function onShowProjects(handler: (filter: string) => void) {
  const listen = (e: Event) => handler((e as CustomEvent<string>).detail);
  window.addEventListener(SHOW_PROJECTS, listen);
  return () => window.removeEventListener(SHOW_PROJECTS, listen);
}
