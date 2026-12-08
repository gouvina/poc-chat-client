import { getDocuments } from "@/app/api/services/documents/documents.server"
import { DocumentsClientPage } from "./page.client"
import { DOCUMENT_PAGE_SIZE, DocumentSortBy, SortOrder } from "@/app/types/document";

type Props = {
    searchParams: Promise<{
        text?: string;
        version?: string;
        rollId?: string;
        scoregt?: string;
        scorelt?: string;
        sortBy?: string,
        sortOrder?: string,
        auth?: string
    }>
}

export default async function DocumentsPage({ searchParams }: Props) {
    const params = await searchParams

    if (params.auth === "expired") {
        return <DocumentsClientPage initialDocuments={[]} initialTotal={0} />
    }

    const queryString = new URLSearchParams(
        Object.entries(params).filter(
            ([, value]) => value !== undefined
        ) as [string, string][]
    ).toString()

    const returnTo = `/documents${queryString ? `?${queryString}` : ""}`

    const documents = await getDocuments(returnTo, {
        text: params.text || undefined,
        version: Number(params.version) || undefined,
        rollId: params.rollId || undefined,
        scoreGt: Number(params.scoregt) || undefined,
        scoreLt: Number(params.scorelt) || undefined,
        sortBy: params.sortBy as DocumentSortBy,
        sortOrder: params.sortOrder as SortOrder,
        limit: DOCUMENT_PAGE_SIZE,
        offset: 0,
    })

    return <DocumentsClientPage initialDocuments={documents.data} initialTotal={documents.total} />
}
