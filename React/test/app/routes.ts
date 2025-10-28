import { type RouteConfig, index } from "@react-router/dev/routes";

export default [index("routes/home.tsx"), { path: "gif/:id", file: "routes/gif-detail.tsx" }] satisfies RouteConfig;
