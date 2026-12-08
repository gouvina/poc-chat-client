import { Document, DocumentSortBy, SortOrder } from "@/app/types/document"


export type DocumentResponse = {
    data: Document[],
    total: number,
}

export type DocumentFilters = {
    text?: string
    version?: number
    rollId?: string
    scoreGt?: number
    scoreLt?: number
    sortBy?: DocumentSortBy,
    sortOrder?: SortOrder,
    limit?: number,
    offset?: number
}
