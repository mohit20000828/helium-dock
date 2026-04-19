import {
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Layout } from "./components/Layout";
import { AboutPage } from "./pages/AboutPage";
import { BlogArticlePage } from "./pages/BlogArticlePage";
import { BlogPage } from "./pages/BlogPage";
import { ContactPage } from "./pages/ContactPage";
import { HomePage } from "./pages/HomePage";
import { InstrumentDetailPage } from "./pages/InstrumentDetailPage";
import { InstrumentsPage } from "./pages/InstrumentsPage";
import { LessonDetailPage } from "./pages/LessonDetailPage";
import { LessonsPage } from "./pages/LessonsPage";
import { PracticePage } from "./pages/PracticePage";
import { PrivacyPage } from "./pages/PrivacyPage";
import { TermsPage } from "./pages/TermsPage";

const rootRoute = createRootRoute();

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});
const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: AboutPage,
});
const instrumentsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/instruments",
  component: InstrumentsPage,
});
const instrumentDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/instruments/$id",
  component: InstrumentDetailPage,
});
const lessonsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/lessons",
  component: LessonsPage,
});
const lessonDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/lessons/$slug",
  component: LessonDetailPage,
});
const practiceRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/practice",
  component: PracticePage,
});
const blogRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/blog",
  component: BlogPage,
});
const blogArticleRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/blog/$slug",
  component: BlogArticlePage,
});
const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  component: ContactPage,
});
const privacyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/privacy",
  component: PrivacyPage,
});
const termsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/terms",
  component: TermsPage,
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  aboutRoute,
  instrumentsRoute,
  instrumentDetailRoute,
  lessonsRoute,
  lessonDetailRoute,
  practiceRoute,
  blogRoute,
  blogArticleRoute,
  contactRoute,
  privacyRoute,
  termsRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
