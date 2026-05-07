import { promises as fs } from "fs";
import path from "path";

type BindingValue = { type: string; value: string };
type SparqlBinding = Record<string, BindingValue>;
type SparqlResponse = {
  head: { vars: string[] };
  results: { bindings: SparqlBinding[] };
};

const QUERY_DIR = path.resolve(process.cwd(), "..", "graph", "queries");
const ENDPOINT = process.env.FUSEKI_QUERY_ENDPOINT ?? "http://localhost:3030/celiac/query";

function replaceValuesClause(query: string, variable: string, value: string) {
  const pattern = new RegExp(`VALUES\\s+\\?${variable}\\s*\\{[^}]*\\}`);
  return query.replace(pattern, `VALUES ?${variable} { ${value} }`);
}

export function shortForm(value: string) {
  if (value.includes("#")) return value.split("#").pop() ?? value;
  return value.split("/").pop() ?? value;
}

export function humanizeTerm(value: string) {
  return shortForm(value)
    .replace(/[-_]/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2");
}

export async function loadQuery(name: string) {
  return fs.readFile(path.join(QUERY_DIR, name), "utf8");
}

export async function runSparqlQuery(query: string) {
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      Accept: "application/sparql-results+json",
      "Content-Type": "application/sparql-query",
    },
    body: query,
    cache: "no-store",
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Fuseki query failed (${response.status}): ${text}`);
  }

  return (await response.json()) as SparqlResponse;
}

export async function runNamedQuery(name: string, replacements: Record<string, string> = {}) {
  let query = await loadQuery(name);
  for (const [variable, value] of Object.entries(replacements)) {
    query = replaceValuesClause(query, variable, value);
  }
  return runSparqlQuery(query);
}

export function getBinding(binding: SparqlBinding, key: string) {
  return binding[key]?.value;
}

export function unique<T>(items: T[]) {
  return Array.from(new Set(items));
}
