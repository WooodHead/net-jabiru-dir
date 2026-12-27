import { createRouter } from "@tanstack/react-router";
import { NotFoundView as NotFoundPage } from "./components/missing";
import { routeTree } from "./routeTree.gen";
export function getRouter() {
  return createRouter({ routeTree, defaultNotFoundComponent: NotFoundPage, scrollRestoration: true });
}
declare module "@tanstack/react-router" {
  interface Register { router: ReturnType<typeof getRouter>; }
}
