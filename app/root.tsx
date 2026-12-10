import type { ReactNode } from "react";
import { isRouteErrorResponse, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import type { Route } from "./+types/root";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  return (
    <div className="container-site py-32">
      <p className="label-mono text-accent">{notFound ? "404" : "Error"}</p>
      <h1 className="mt-3 font-display text-5xl font-bold tracking-[-0.04em] text-fg">{notFound ? "This page doesn't exist." : "Something went wrong."}</h1>
      <p className="mt-4">
        <a href="/" className="text-accent underline-offset-4 hover:underline">
          Back to the home page
        </a>
      </p>
    </div>
  );
}
