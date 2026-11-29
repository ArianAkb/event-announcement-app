import { createBrowserRouter } from "react-router-dom";
import { RouterProvider } from "react-router-dom";
import EventsPage, { loader as eventsLoader } from "./pages/Events.js";
import EventDetailPage, {
  loader as eventDetailLoader,
  action as deleteEventAction,
} from "./pages/EventDetailPage";
import NewEventPage from "./pages/NewEventPage";
import EditEventPage from "./pages/EditEventPage";
import HomePage from "./pages/HomePage";
import EventRootLayout from "./pages/EventRoot.js";
import RootLayout from "./pages/Root.js";
import ErrorPage from "./pages/Error.js";
import { action as eventManipulatation } from "./components/EventForm.js";
import NewsletterPage from "./pages/Newsletter.js";
import { action as newsletterAction } from "./pages/Newsletter.js";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: "events",
        element: <EventRootLayout />,
        children: [
          {
            index: true,
            element: <EventsPage />,
            loader: eventsLoader,
          },
          {
            path: ":eventId",
            id: "event-detail",
            loader: eventDetailLoader,
            children: [
              {
                index: true,
                element: <EventDetailPage />,
                action: deleteEventAction,
              },
              {
                path: "edit",
                element: <EditEventPage />,
                action: eventManipulatation,
              },
            ],
          },
          {
            path: "new",
            element: <NewEventPage />,
            action: eventManipulatation,
          },
        ],
      },
      {
        path: "newsletter",
        element: <NewsletterPage />,
        action: newsletterAction,
      },
    ],
  },
]);
function App() {
  return <RouterProvider router={router}></RouterProvider>;
}

export default App;
