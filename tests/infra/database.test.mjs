import { expect, test, vi } from "vitest";
import { connectionConfig } from "../../infra/database.js";

const postgresVariables = {
  POSTGRES_HOST: "localhost",
  POSTGRES_PORT: "5432",
  POSTGRES_USER: "local_user",
  POSTGRES_PASSWORD: "local_password",
  POSTGRES_DB: "local_db",
};

test("a valid DATABASE_URL takes precedence over the POSTGRES_* variables and uses SSL", () => {
  for (const url of [
    "postgres://user:secret@db.example.com/app",
    "postgresql://user:secret@db.example.com/app?sslmode=verify-full",
  ]) {
    expect(
      connectionConfig({ ...postgresVariables, DATABASE_URL: url }),
    ).toEqual({ connectionString: url, ssl: true });
  }
});

test("an invalid DATABASE_URL falls back to the POSTGRES_* variables", () => {
  const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

  for (const url of ["not a url", "mysql://user:secret@db.example.com/app"]) {
    expect(
      connectionConfig({ ...postgresVariables, DATABASE_URL: url }),
    ).toEqual({
      host: "localhost",
      port: "5432",
      user: "local_user",
      password: "local_password",
      database: "local_db",
    });
  }

  expect(warn).toHaveBeenCalledTimes(2);
  warn.mockRestore();
});

test("without DATABASE_URL the POSTGRES_* variables are used without SSL", () => {
  expect(connectionConfig(postgresVariables)).toEqual({
    host: "localhost",
    port: "5432",
    user: "local_user",
    password: "local_password",
    database: "local_db",
  });
});
