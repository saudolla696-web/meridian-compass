import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    // Route changes must not animate through the previous page's scroll offset.
    // Ordinary same-page anchors still use the site's smooth scroll behaviour.
    scrollRestorationBehavior: "instant",
    defaultHashScrollIntoView: { behavior: "instant" },
    defaultPreloadStaleTime: 0,
  });

  return router;
};
