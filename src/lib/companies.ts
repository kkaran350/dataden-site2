import companiesData from "@/data/companies.json";

export type Company = {
  slug: string;
  name: string;
  sector: string;
  city: string;
  reportFile: string;
  currentPrice: number | null;
  revenueCr: number;
  revenueChangePct: number;
  patCr: number;
  opmPct: number;
  npmPct: number;
  healthScore: number;
  healthGrade: string;
  healthLabel: string;
  lastUpdated: string;
};

/**
 * Data-access layer for company records.
 *
 * Every page in this app reads company data ONLY through the functions
 * below — never by importing companies.json directly. That means when
 * you're ready to move from a static JSON file to a real database
 * (Postgres, Supabase, etc.), you only need to rewrite the *inside* of
 * these two functions. Every page, component, and search feature that
 * calls them keeps working exactly as-is.
 *
 * Example future version of getAllCompanies():
 *   export async function getAllCompanies() {
 *     const { rows } = await sql`SELECT * FROM companies`;
 *     return rows;
 *   }
 */

export async function getAllCompanies(): Promise<Company[]> {
  return companiesData as Company[];
}

export async function getCompanyBySlug(
  slug: string
): Promise<Company | undefined> {
  const companies = await getAllCompanies();
  return companies.find((c) => c.slug === slug);
}

export async function getAllSectors(): Promise<string[]> {
  const companies = await getAllCompanies();
  return Array.from(new Set(companies.map((c) => c.sector))).sort();
}
