const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET,POST,PATCH,DELETE",
  "Access-Control-Allow-Headers": "Content-Type",
};

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...CORS_HEADERS,
      "Content-Type": "application/json",
    },
  });
}

function isValidText(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function isValidDate(value) {
  return (
    typeof value === "string" &&
    value.length > 0 &&
    !Number.isNaN(new Date(value).getTime())
  );
}

function isValidImageUrl(value) {
  return typeof value === "string" && value.startsWith("http");
}

function validate(data) {
  const errors = {};

  if (!isValidText(data.title)) {
    errors.title = "Invalid title.";
  }

  if (!isValidText(data.description)) {
    errors.description = "Invalid description.";
  }

  if (!isValidDate(data.date)) {
    errors.date = "Invalid date.";
  }

  if (!isValidImageUrl(data.image)) {
    errors.image = "Invalid image.";
  }

  return errors;
}

async function readBody(request) {
  try {
    const body = await request.json();
    return body && typeof body === "object" && !Array.isArray(body) ? body : {};
  } catch {
    return null;
  }
}

function toEvent(row) {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    date: row.date,
    image: row.image,
  };
}

async function listEvents(env) {
  const { results } = await env.DB.prepare(
    "SELECT id, title, description, date, image FROM events ORDER BY rowid DESC"
  ).all();

  return json({ events: results.map(toEvent) });
}

async function getEvent(id, env) {
  const row = await env.DB.prepare(
    "SELECT id, title, description, date, image FROM events WHERE id = ?"
  )
    .bind(id)
    .first();

  if (!row) {
    return json({ message: "Could not find event for id " + id }, 404);
  }

  return json({ event: toEvent(row) });
}

async function addEvent(request, env) {
  const data = await readBody(request);

  if (data === null) {
    return json({ message: "Invalid JSON body." }, 400);
  }

  const errors = validate(data);

  if (Object.keys(errors).length > 0) {
    return json(
      {
        message: "Adding the event failed due to validation errors.",
        errors,
      },
      422
    );
  }

  const event = {
    id: crypto.randomUUID(),
    title: data.title,
    description: data.description,
    date: data.date,
    image: data.image,
  };

  await env.DB.prepare(
    "INSERT INTO events (id, title, description, date, image) VALUES (?, ?, ?, ?, ?)"
  )
    .bind(event.id, event.title, event.description, event.date, event.image)
    .run();

  return json({ message: "Event saved.", event }, 201);
}

async function updateEvent(id, request, env) {
  const data = await readBody(request);

  if (data === null) {
    return json({ message: "Invalid JSON body." }, 400);
  }

  const errors = validate(data);

  if (Object.keys(errors).length > 0) {
    return json(
      {
        message: "Updating the event failed due to validation errors.",
        errors,
      },
      422
    );
  }

  const existing = await env.DB.prepare("SELECT id FROM events WHERE id = ?")
    .bind(id)
    .first();

  if (!existing) {
    return json({ message: "Could not find event for id " + id }, 404);
  }

  const event = {
    id,
    title: data.title,
    description: data.description,
    date: data.date,
    image: data.image,
  };

  await env.DB.prepare(
    "UPDATE events SET title = ?, description = ?, date = ?, image = ? WHERE id = ?"
  )
    .bind(event.title, event.description, event.date, event.image, id)
    .run();

  return json({ message: "Event updated.", event });
}

async function deleteEvent(id, env) {
  await env.DB.prepare("DELETE FROM events WHERE id = ?").bind(id).run();

  return json({ message: "Event deleted." });
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    const { pathname } = new URL(request.url);
    const match = pathname.match(/^\/events(?:\/([^/]+))?\/?$/);

    if (!match) {
      return json({ message: "Not found." }, 404);
    }

    let id = match[1] ?? null;

    if (id !== null) {
      try {
        id = decodeURIComponent(id);
      } catch {
        // Keep the raw value if it is not valid percent-encoding.
      }
    }

    try {
      if (id === null) {
        if (request.method === "GET") {
          return await listEvents(env);
        }

        if (request.method === "POST") {
          return await addEvent(request, env);
        }
      } else {
        if (request.method === "GET") {
          return await getEvent(id, env);
        }

        if (request.method === "PATCH") {
          return await updateEvent(id, request, env);
        }

        if (request.method === "DELETE") {
          return await deleteEvent(id, env);
        }
      }

      return json({ message: "Method not allowed." }, 405);
    } catch (error) {
      console.error(error);
      return json({ message: "Something went wrong." }, 500);
    }
  },
};
