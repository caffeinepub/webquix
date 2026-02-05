import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createRouter, RouterProvider, createRoute, createRootRoute } from '@tanstack/react-router';
import LandingPage from './pages/LandingPage';
import CaseStudyPage from './pages/CaseStudyPage';

const queryClient = new QueryClient();

const rootRoute = createRootRoute({
  component: () => <RouterProvider router={router} />
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: LandingPage
});

const caseStudyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/case-studies/$slug',
  component: CaseStudyPage
});

const routeTree = rootRoute.addChildren([indexRoute, caseStudyRoute]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}
