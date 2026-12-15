import { availableRooms, database } from "@/lib/database";
import { validStay, quote } from "@/lib/stay";
import { randomUUID } from "node:crypto";

function error(message: string, status = 400) {
  return Response.json({ error: message }, { status });
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return error("Expected JSON.", 415);
  const input = await request.json().catch(() => null);
  if (!input || typeof input !== "object") return error("Check the form and try again.");
  const name = typeof input.name === "string" ? input.name.trim() : "";
  const email = typeof input.email === "string" ? input.email.trim() : "";
  const message = typeof input.message === "string" ? input.message.trim() : "";
  const topic = typeof input.topic === "string" ? input.topic.trim() : "";
  if (
    !name ||
    name.length > 120 ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    message.length > 2000
  ) {
    return error("Enter your name and a valid email address. Messages can have up to 2,000 characters.");
  }
  const booking = input.kind === "booking";
  if (
    booking ? !validStay(input) : input.kind !== "contact" || !topic || topic.length > 120 || !message
  ) {
    return error("Please complete all the required fields.");
  }
  const reference = "VR-" + randomUUID().slice(0, 8).toUpperCase();
  const db = database();
  try {
    if (!booking) {
      db.prepare("INSERT INTO messages(reference,name,email,topic,message) VALUES(?,?,?,?,?)").run(
        reference,
        name,
        email,
        topic,
        message,
      );
      return Response.json({ reference }, { status: 201 });
    }
    db.exec("BEGIN IMMEDIATE");
    const room = availableRooms(db, input).find((r) => r.slug === input.room);
    if (!room) {
      db.exec("ROLLBACK");
      return error("That room is no longer available. Please check availability again.", 409);
    }
    const total = quote(input, room.rate).total;
    db.prepare(
      `INSERT INTO bookings(reference,name,email,message,room,arrival,departure,adults,children,total)
      VALUES(?,?,?,?,?,?,?,?,?,?)`,
    ).run(
      reference,
      name,
      email,
      message,
      room.slug,
      input.arrival,
      input.departure,
      input.adults,
      input.children,
      total,
    );
    db.exec("COMMIT");
    return Response.json({ reference, total }, { status: 201 });
  } catch {
    return error("We couldn’t save your details. Please try again.", 500);
  } finally {
    db.close();
  }
}
