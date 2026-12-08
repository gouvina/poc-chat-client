import { Roll } from "./roll"

export type Document = {
    id: number
    page?: number
    score?: number
    version?: string
    text?: string
    roll: Roll
}

export const DOCUMENT_PAGE_SIZE = 45

export type DocumentSortBy = "id" | "rollNumber" | "page" | "score"
export type SortOrder = "ASC" | "DESC"
