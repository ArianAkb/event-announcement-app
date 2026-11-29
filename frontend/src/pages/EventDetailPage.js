import {
  redirect,
  useRouteLoaderData,
  Await,
} from "react-router-dom";
import EventItem from "../components/EventItem";
import { API_URL } from "../util/api";

import EventsList from "../components/EventsList";
import { Suspense } from "react";

function EventDetailPage() {
  const { event, events } = useRouteLoaderData("event-detail");
  return (
    <>
      <Suspense fallback={<p style={{ textAlign: "center" }}>Loading...</p>}>
        <Await resolve={event}>
          {(loadedEvent) => <EventItem event={loadedEvent} />}
        </Await>
      </Suspense>
      <Suspense fallback={<p style={{ textAlign: "center" }}>Loading...</p>}>
        <Await resolve={events}>
          {(loadedEvents) => <EventsList events={loadedEvents} />}
        </Await>
      </Suspense>
    </>
  );
}
export default EventDetailPage;

export async function loadEvent(id) {
  const response = await fetch(API_URL + "/events/" + id);
  if (!response.ok) {
    throw new Response(
      JSON.stringify({ message: "could not fetch details for selected event" }),
      {
        status: 500,
      }
    );
  } else {
    const resData = await response.json();
    return resData.event;
  }
}

export async function loadEvents() {
  const response = await fetch(API_URL + "/events");

  if (!response.ok) {
    throw new Response(JSON.stringify({ message: "could not fetch events" }), {
      status: 500,
    });
  } else {
    const resData = await response.json();
    return resData.events;
  }
}

export async function loader({ request, params }) {
  const id = params.eventId;
  return ({
    event: await loadEvent(id),
    events: loadEvents(),
  });
}

export async function action({ request, params }) {
  const id = params.eventId;
  const response = await fetch(API_URL + "/events/" + id, {
    method: request.method,
  });

  if (!response.ok) {
    throw new Response(JSON.stringify({ message: "could not delete event" }), {
      status: 500,
    });
  }
  return redirect("/events");
}
