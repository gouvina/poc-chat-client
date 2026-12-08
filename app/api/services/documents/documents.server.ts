import { apiFetch } from "../../server";
import { DocumentFilters, DocumentResponse } from "./types";

export async function getDocuments(returnTo: string, filters?: DocumentFilters) {
    const params = new URLSearchParams()

    if (filters?.text) params.set("text", filters.text)
    if (filters?.version !== undefined) params.set("version", `v${String(filters.version)}`)
    if (filters?.rollId) params.set("rollId", filters.rollId)
    if (filters?.scoreGt !== undefined) params.set("scoregt", String(filters.scoreGt))
    if (filters?.scoreLt !== undefined) params.set("scorelt", String(filters.scoreLt))

    if (filters?.sortBy !== undefined) params.set("sortBy", filters.sortBy)
    if (filters?.sortOrder !== undefined) params.set("sortOrder", filters.sortOrder)

    if (filters?.limit !== undefined) params.set("limit", String(filters.limit))
    if (filters?.offset !== undefined) params.set("offset", String(filters.offset))


    const query = params.toString()

    return apiFetch<DocumentResponse>(`/documents${query ? `?${query}` : ""}`, returnTo)
}
