import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/index.tsx"),
  route("/glowtify", "routes/glowtify.tsx"),
] satisfies RouteConfig;
