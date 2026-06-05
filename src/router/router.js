import loginView from "@/views/loginView.js";
import homeView from "@/views/homeView.js";
import NotFoundView from "@/views/notFound.js";
import { isAuthenticated } from "@/utils.js";

const routes = {
  "/": loginView,
  "/home": homeView,
};

export const navigateTo = (path) => {
  history.pushState({}, "", path);
  router();
};

export const router = () => {
  const app = document.querySelector("#app");
  if (!app) return;

  let path = window.location.pathname;
  const loggedIn = isAuthenticated();

  // Guard de protección de rutas
  if (path === "/home" && !loggedIn) {
    history.pushState({}, "", "/");
    path = "/";
  } else if (path === "/" && loggedIn) {
    history.pushState({}, "", "/home");
    path = "/home";
  }

  const view = routes[path] || NotFoundView;

  app.innerHTML = view();
};

window.addEventListener("popstate", router);