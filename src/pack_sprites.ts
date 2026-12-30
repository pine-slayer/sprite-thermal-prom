import { Database } from "bun:sqlite";
const dbPath = process.argv[2] ?? "sensors.db";
const db = new Database(dbPath, { readonly: true });
const rows = db.query("SELECT name, length(svg) AS bytes FROM sensor_icons").all() as { name: string; bytes: number }[];
for (const row of rows) {
  process.stdout.write(`svg_sprite_bytes{sensor="${row.name}"} ${row.bytes}\n`);
}
db.close();