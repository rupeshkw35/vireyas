import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { rooms, type Room } from "@/data/resort";
import { type Stay } from "@/lib/stay";

export function database() {
  const dir = process.env.RESORT_STORE || path.join(process.cwd(), ".resort");
  mkdirSync(dir, { recursive: true });
  const db = new DatabaseSync(path.join(dir, "vireya.sqlite"));
  db.exec(`
    PRAGMA busy_timeout = 5000;
    CREATE TABLE IF NOT EXISTS bookings (
      reference TEXT PRIMARY KEY, created TEXT DEFAULT CURRENT_TIMESTAMP,
      name TEXT, email TEXT, message TEXT, room TEXT, arrival TEXT, departure TEXT,
      adults INTEGER, children INTEGER, total INTEGER
    );
    CREATE INDEX IF NOT EXISTS booking_dates ON bookings (room, arrival, departure);
    CREATE TABLE IF NOT EXISTS messages (
      reference TEXT PRIMARY KEY, created TEXT DEFAULT CURRENT_TIMESTAMP,
      name TEXT, email TEXT, topic TEXT, message TEXT
    );
  `);
  return db;
}

function available(db: DatabaseSync, room: Room, stay: Stay) {
  if (room.capacity < stay.adults + stay.children) return false;
  // Occupancy can change each night. A departure frees its room before the next arrival.
  const changes = db
    .prepare(
      `
    WITH overlaps AS (
      SELECT arrival, departure FROM bookings
      WHERE room = ? AND arrival < ? AND departure > ?
    )
    SELECT day, SUM(delta) AS change FROM (
      SELECT MAX(arrival, ?) AS day, 1 AS delta FROM overlaps
      UNION ALL SELECT departure AS day, -1 AS delta FROM overlaps
    ) GROUP BY day ORDER BY day
  `,
    )
    .all(room.slug, stay.departure, stay.arrival, stay.arrival);
  let filled = 0;
  for (const row of changes) {
    filled += Number(row.change);
    if (filled >= room.stock) return false;
  }
  return true;
}

export function availableRooms(db: DatabaseSync, stay: Stay) {
  return rooms.filter((room) => available(db, room, stay));
}
