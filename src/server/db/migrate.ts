import { sql } from "bun";

const path = process.argv[2];
if (!path) throw new Error("Pass a migration file");

await sql.file(path);
await sql.close();
console.log(`Done: ${path}`);
