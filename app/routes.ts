import { index, route, type RouteConfig } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("projects/solaris", "routes/solaris.tsx"),
  route("projects/h-tech", "routes/h-tech.tsx"),
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
