import { domainOrder } from "./catalog";
export * from "./catalog";
import principlesJson from "../data/principles.json";
import sourcesJson from "../data/sources.json";

export type PrincipleType = "objective" | "contextual" | "stylistic";

export type Principle = {
  id: string;
  title: string;
  layer: "L1";
  domain: string;
  subdomain?: string;
  type: PrincipleType;
  confidence: number;
  status: string;
  tags: string[];
  related: string[];
  depends_on: string[];
  conflicts_with: string[];
  supersedes: string[];
  sources: string[];
  first_added: string;
  last_verified: string;
  file: string;
  statement: string;
  sections: Record<string, string>;
  rawMarkdown: string;
  searchText: string;
};

export type Source = {
  key: string;
  type: string;
  tier: string;
  citation: string;
  notes: string;
  group: string;
  url: string;
  verification: string;
};


export const principles = principlesJson as Principle[];
export const sources = sourcesJson as Source[];
export const principleById = new Map(principles.map((principle) => [principle.id, principle]));
export const sourceByKey = new Map(sources.map((source) => [source.key, source]));

export const domainCounts = Object.fromEntries(
  domainOrder.map((domain) => [domain, principles.filter((principle) => principle.domain === domain).length]),
);
