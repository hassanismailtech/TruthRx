export const MAX_CLAIM_LENGTH = 280;
export const MAX_RESULTS = 8;
const MAX_UPSTREAM_BYTES = 256 * 1024;
const EUROPE_PMC_SEARCH = "https://www.ebi.ac.uk/europepmc/webservices/rest/search";

export interface EvidenceRecord {
  id: string;
  title: string;
  source: string;
  publishedAt: string;
  authors: string;
  url: string;
  doi?: string;
  pmid?: string;
  pmcid?: string;
}

export interface EvidenceSearchResponse {
  source: "Europe PMC";
  searchedAt: string;
  count: number;
  results: EvidenceRecord[];
}

export type EvidenceSearchErrorCode = "invalid_query" | "upstream_unavailable" | "upstream_invalid";

export class EvidenceSearchError extends Error {
  constructor(public readonly code: EvidenceSearchErrorCode) {
    super(code);
    this.name = "EvidenceSearchError";
  }
}

interface SearchOptions {
  fetcher?: typeof fetch;
  timeoutMs?: number;
  now?: () => Date;
}

function text(value: unknown, fallback: string): string {
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
}

function normalizeRecords(payload: unknown): EvidenceRecord[] {
  if (!payload || typeof payload !== "object") throw new EvidenceSearchError("upstream_invalid");
  const resultList = (payload as { resultList?: { result?: unknown } }).resultList;
  if (!resultList || !Array.isArray(resultList.result)) throw new EvidenceSearchError("upstream_invalid");
  return resultList.result.slice(0, MAX_RESULTS).flatMap((candidate): EvidenceRecord[] => {
    if (!candidate || typeof candidate !== "object") return [];
    const record = candidate as Record<string, unknown>;
    const title = text(record.title, "");
    const source = text(record.journalTitle, text(record.bookOrReportDetails, "Europe PMC record"));
    const pmid = typeof record.pmid === "string" && /^\d+$/.test(record.pmid) ? record.pmid : undefined;
    const pmcid = typeof record.pmcid === "string" && /^PMC\d+$/i.test(record.pmcid) ? record.pmcid : undefined;
    const doi = typeof record.doi === "string" && /^[\w./-]+$/.test(record.doi) ? record.doi : undefined;
    const id = pmid ? `pmid:${pmid}` : pmcid ? pmcid : doi ? `doi:${doi}` : "";
    if (!title || !id) return [];
    const url = pmid
      ? `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`
      : pmcid
        ? `https://europepmc.org/articles/${pmcid}`
        : `https://doi.org/${encodeURIComponent(doi!)}`;
    return [{
      id,
      title,
      source,
      publishedAt: text(record.firstPublicationDate, text(record.pubYear, "Date not provided")),
      authors: text(record.authorString, "Authors not provided"),
      url,
      ...(doi ? { doi } : {}),
      ...(pmid ? { pmid } : {}),
      ...(pmcid ? { pmcid } : {}),
    }];
  });
}

async function readJson(response: Response): Promise<unknown> {
  const declaredLength = Number(response.headers.get("content-length"));
  if (Number.isFinite(declaredLength) && declaredLength > MAX_UPSTREAM_BYTES) {
    await response.body?.cancel();
    throw new EvidenceSearchError("upstream_invalid");
  }
  if (!response.body) throw new EvidenceSearchError("upstream_invalid");
  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > MAX_UPSTREAM_BYTES) {
      await reader.cancel();
      throw new EvidenceSearchError("upstream_invalid");
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
  try { return JSON.parse(new TextDecoder().decode(bytes)); }
  catch { throw new EvidenceSearchError("upstream_invalid"); }
}

/** Returns bibliographic candidates from Europe PMC; it does not assess a claim. */
export async function searchEvidence(rawClaim: string, options: SearchOptions = {}): Promise<EvidenceSearchResponse> {
  const claim = rawClaim.trim();
  if (claim.length < 3 || claim.length > MAX_CLAIM_LENGTH) throw new EvidenceSearchError("invalid_query");
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), options.timeoutMs ?? 8_000);
  const params = new URLSearchParams({ query: claim, format: "json", resultType: "lite", pageSize: String(MAX_RESULTS) });
  try {
    const response = await (options.fetcher ?? fetch)(`${EUROPE_PMC_SEARCH}?${params}`, {
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });
    if (!response.ok) throw new EvidenceSearchError("upstream_unavailable");
    const payload = await readJson(response);
    const results = normalizeRecords(payload);
    return { source: "Europe PMC", searchedAt: (options.now ?? (() => new Date()))().toISOString(), count: results.length, results };
  } catch (error) {
    if (error instanceof EvidenceSearchError) throw error;
    throw new EvidenceSearchError("upstream_unavailable");
  } finally {
    clearTimeout(timeout);
  }
}
