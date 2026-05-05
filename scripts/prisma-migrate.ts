import { existsSync } from "node:fs";
import path from "node:path";
import { execFileSync, execSync } from "node:child_process";

const databaseUrl = process.env.DATABASE_URL ?? "file:./dev.db";
const schemaDirectory = path.resolve(process.cwd(), "prisma");

function getRunner() {
  return process.platform === "win32"
    ? path.join(process.cwd(), "node_modules", ".bin", "prisma.cmd")
    : path.join(process.cwd(), "node_modules", ".bin", "prisma");
}

function toSqliteFilePath(url: string) {
  if (!url.startsWith("file:")) {
    return null;
  }

  const raw = url.replace("file:", "");
  if (raw.startsWith("./") || raw.startsWith("../")) {
    return path.resolve(schemaDirectory, raw);
  }

  return raw;
}

function toExecutableUrl(url: string) {
  const sqlitePath = toSqliteFilePath(url);
  return sqlitePath ? `file:${sqlitePath}` : url;
}

function runPrisma(args: string[], input?: string) {
  if (process.platform === "win32") {
    const command = `"${getRunner()}" ${args
      .map((arg) => (/[()\s]/.test(arg) ? `"${arg}"` : arg))
      .join(" ")}`;
    return execSync(command, {
      cwd: process.cwd(),
      encoding: "utf8",
      input,
      env: process.env,
      stdio: ["pipe", "pipe", "pipe"],
    });
  }

  return execFileSync(getRunner(), args, {
    cwd: process.cwd(),
    encoding: "utf8",
    input,
    env: process.env,
    stdio: ["pipe", "pipe", "pipe"],
  });
}

function main() {
  const executableUrl = toExecutableUrl(databaseUrl);
  const sqlitePath = toSqliteFilePath(databaseUrl);
  const fileExists = sqlitePath ? existsSync(sqlitePath) : false;

  const diffArgs = fileExists
    ? ["migrate", "diff", "--from-url", executableUrl, "--to-schema-datamodel", "prisma/schema.prisma", "--script"]
    : ["migrate", "diff", "--from-empty", "--to-schema-datamodel", "prisma/schema.prisma", "--script"];

  const sql = runPrisma(diffArgs).trim();

  if (!sql || sql.includes("-- This is an empty migration.")) {
    console.info("Database schema is already up to date.");
    return;
  }

  runPrisma(["db", "execute", "--stdin", "--url", executableUrl], `${sql}\n`);
  console.info("Database schema applied successfully.");
}

main();
