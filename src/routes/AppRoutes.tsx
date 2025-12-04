import { Spinner } from "@chakra-ui/react";
import { Suspense } from "react";
import { useRoutes } from "react-router-dom";
import Layout from "../layout";
import { NAVIGATION_ROUTES } from "./routeConstants";
import Home from "../pages/Home";
import Portfolio from "../pages/Portfolio";

interface RouteConfig {
  path: string;
  element: React.ReactNode;
}

const protectedRoutes: RouteConfig[] = [
  {
    path: NAVIGATION_ROUTES.HOME,
    element: <Home />,
  },
  {
    path: NAVIGATION_ROUTES.PORTFOLIO,
    element: <Portfolio />,
  },
];

const publicRoutes: RouteConfig[] = [
  {
    path: "/dummy-open",
    element: <>dummy open</>,
  },
];

const appendProtectedRoute = (routes: RouteConfig[]): RouteConfig[] => {
  return routes.map((route) => ({
    ...route,
    element: <Layout>{route.element}</Layout>,
  }));
};

const appendOpenRoute = (routes: RouteConfig[]): RouteConfig[] => {
  return routes.map((route) => ({
    ...route,
    element: <Layout>{route.element}</Layout>,
  }));
};

const AppRoutes = () => {
  // auth check placeholder
  const isAuthenticated = true;

  const protectedWrapped = appendProtectedRoute(protectedRoutes);
  const publicWrapped = appendOpenRoute(publicRoutes);

  const element = useRoutes(isAuthenticated ? protectedWrapped : publicWrapped);

  return <Suspense fallback={<Spinner size="xl" />}>{element}</Suspense>;
};

export default AppRoutes;
