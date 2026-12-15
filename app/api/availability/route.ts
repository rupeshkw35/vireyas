import { availableRooms, database } from "@/lib/database";
import { fromQuery, validStay } from "@/lib/stay";

export async function GET(request: Request) {
  const stay = fromQuery(new URL(request.url).searchParams);
  if (!validStay(stay))
    return Response.json({ error: "Check your dates and guest count." }, { status: 400 });
  const db = database();
  try {
    const rooms = availableRooms(db, stay).map((room) => room.slug);
    return Response.json({ rooms }, { headers: { "Cache-Control": "no-store" } });
  } finally {
    db.close();
  }
}
