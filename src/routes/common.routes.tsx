import type { IRoute } from "src/interfaces/route.interface";
import { AuthLayout } from "src/layouts/auth.layout";
import { SignIn } from "src/pages/auth/SignIn";
import { Playground } from "src/pages/playground/Playground";

export const commonRoutes: IRoute[] = [
  {
    path: "/",
    name: "",
    element: <AuthLayout />,
    children: [
      {
        path: "",
        name: "Sign In",
        element: <SignIn />,
      },
    ],
  },
  {
    path: "/playground",
    name: "Playground",
    element: <AuthLayout />,
    children: [
      {
        path: "",
        name: "Playground",
        element: <Playground />,
      },
    ],
  },
];
