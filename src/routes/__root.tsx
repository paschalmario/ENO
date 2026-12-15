import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

import appCss from "../styles.css?url";
import { SiteShell } from "@/components/eno-shell";
import { Placeholder } from "@/components/eno-ui";

// Runs before first paint: skips the preloader for return visits in the same
// session and for visitors who prefer reduced motion.
const preloaderGate = `try{if(sessionStorage.getItem('eno-visited')||matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('no-pre')}catch(e){}`;

function NotFoundComponent() {
  return (
    <div className="wrap phead" style={{ textAlign: "center", maxWidth: 560 }}>
      <Placeholder
        label="The Eno Art Class mascot"
        className="contain"
        src="/images/brand/mascot-sticker.webp"
      />
      <h1 style={{ marginTop: 28 }}>404</h1>
      <p style={{ margin: "14px auto 28px" }}>
        This page doesn’t exist or has moved. Let’s get you back to the first chapter.
      </p>
      <Link className="btn btn-mint" to="/">
        Go home
      </Link>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="wrap phead" style={{ textAlign: "center", maxWidth: 560 }}>
      <h1 style={{ fontSize: 52 }}>THIS PAGE DIDN’T LOAD.</h1>
      <p style={{ margin: "14px auto 28px" }}>
        Something went wrong on our end. Try again, or head back home.
      </p>
      <div className="row" style={{ justifyContent: "center" }}>
        <button
          className="btn btn-mint"
          type="button"
          onClick={() => {
            router.invalidate();
            reset();
          }}
        >
          Try again
        </button>
        <a className="btn" href="/">
          Go home
        </a>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "ENO ART CLASS" },
      {
        name: "description",
        content: "Manga and illustration classes with Eno Haro in London and online.",
      },
      { name: "author", content: "ENO ART CLASS" },
      { name: "theme-color", content: "#a3e0c6" },
      { property: "og:title", content: "ENO ART CLASS" },
      {
        property: "og:description",
        content: "Imagine • Challenge • Draw. Manga and illustration classes in London and online.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Anton&family=Gochi+Hand&family=Inter:wght@400;500;600;700&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preloaderGate }} />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <SiteShell>
        <Outlet />
      </SiteShell>
    </QueryClientProvider>
  );
}
