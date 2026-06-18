import { createBrowserRouter } from "react-router";
import { RootLayout } from "./components/RootLayout";
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { CoursesPage } from "./pages/CoursesPage";
import { BlogPage } from "./pages/BlogPage";
import { BlogPostDigitalMarketing } from "./pages/BlogPostDigitalMarketing";
import { BlogPostCourseAnnouncement } from "./pages/BlogPostCourseAnnouncement";
import { TeamPage } from "./pages/TeamPage";
import { ContactPage } from "./pages/ContactPage";
import { NotFoundPage } from "./pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "about", Component: AboutPage },
      { path: "courses", Component: CoursesPage },
      { path: "blog", Component: BlogPage },
      { path: "blog/what-is-digital-marketing", Component: BlogPostDigitalMarketing },
      { path: "blog/digital-marketing-course-announcement", Component: BlogPostCourseAnnouncement },
      { path: "team", Component: TeamPage },
      { path: "contact", Component: ContactPage },
      { path: "*", Component: NotFoundPage },
    ],
  },
]);
