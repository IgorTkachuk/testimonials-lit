import { render } from "lit-html";

const routes = {};

export function addRoute(path, component) {
  routes[path] = component;
}

export function navigate(path) {
  window.history.pushState({}, path, window.location.origin + path);

  renderRoute();
}

export function renderRoute() {
  const path = window.location.pathname;
  const view = routes[path] || routes["404"];
  console.log(view);

  render(view, document.body);
}

window.addEventListener("popstate", renderRoute);
