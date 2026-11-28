import { createRouter } from "@solidjs/router";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import About from "./pages/About";
import Checkout from "./pages/Checkout";
import NotFound from "./pages/NotFound";

export const Router = createRouter({
  routes: [
    { path: "/", component: Home },
    { path: "/menu", component: Menu },
    { path: "/about", component: About },
    { path: "/order", component: Checkout },
    { path: "*404", component: NotFound },
  ],
});

export const { paths } = Router;
