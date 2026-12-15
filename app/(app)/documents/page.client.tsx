"use client"

import { useCallback, useRef, useState } from "react"
import { useTranslations } from "next-intl"

import { DocumentsTable } from "./components/DocumentsTable"
import { DocumentWorkspace } from "./components/DocumentWorkspace"
import { DocumentsFilter } from "./components/DocumentsFilter"
import { DOCUMENT_PAGE_SIZE, SortOrder, type Document, type DocumentSortBy } from "@/app/types/document"
import { useSearchParams } from "next/navigation"
import { getDocuments } from "@/app/api/services/documents/documents.client"

type Props = {
    initialDocuments: Document[]
    initialTotal: number
}

export function DocumentsClientPage({ initialDocuments, initialTotal }: Props) {
    const t = useTranslations("Documents")
    const searchParams = useSearchParams()

    const [documents, setDocuments] = useState<Document[]>(initialDocuments)
    const [total, setTotal] = useState(initialTotal)
    const [selectedDocument, setSelectedDocument] = useState<Document | null>(null)

    const isFetching = useRef(false)

    const queryString = searchParams.toString()

    // Reset the list when the server sends a new initial result set (e.g. filters changed)
    const [prevInitial, setPrevInitial] = useState({ initialDocuments, initialTotal })
    if (prevInitial.initialDocuments !== initialDocuments || prevInitial.initialTotal !== initialTotal) {
        setPrevInitial({ initialDocuments, initialTotal })
        setDocuments(initialDocuments)
        setTotal(initialTotal)
    }

    const nextOffset = documents.length

    const loadMore = useCallback(async () => {
        if (isFetching.current || nextOffset >= total) {
            return
        }

        isFetching.current = true

        try {
            const params = new URLSearchParams(queryString)

            const versionParam = params.get("version")
            const version = versionParam
                ? Number(versionParam.replace(/^v/, ""))
                : undefined

            const response = await getDocuments({
                text: params.get("text") || undefined,
                version,
                rollId: params.get("rollId") || undefined,
                scoreGt: params.has("scoregt")
                    ? Number(params.get("scoregt"))
                    : undefined,
                scoreLt: params.has("scorelt")
                    ? Number(params.get("scorelt"))
                    : undefined,
                sortBy: (params.get("sortBy") || undefined) as DocumentSortBy | undefined,
                sortOrder: (params.get("sortOrder") || undefined) as SortOrder | undefined,
                limit: DOCUMENT_PAGE_SIZE,
                offset: nextOffset,
            })

            setDocuments(prev => [...prev, ...response.data])
            setTotal(response.total)
        } catch (error) {
            console.error("Failed to load more documents: ", error)
        } finally {
            isFetching.current = false
        }
    }, [queryString, total, nextOffset])

    const hasMore = documents.length < total

    return (
        <div className="flex min-h-0 min-w-0 flex-1 flex-col bg-bg">
            <div className={"flex min-h-0 flex-1 flex-col px-6 py-6"}>
                <DocumentWorkspace document={selectedDocument} onCloseViewer={() => setSelectedDocument(null)} showMetadata={false}>
                    <div className="mb-6 grid grid-cols-[4fr_6fr] items-end gap-6">
                        <div>
                            <h1 className="text-xl font-semibold text-text-primary">
                                {t('title')}
                            </h1>

                            <p className="mt-1 text-text-tertiary">
                                {t("subtitle")}
                            </p>
                        </div>

                        <DocumentsFilter />
                    </div>

                    <div className="min-h-0 flex-1">
                        <DocumentsTable
                            documents={documents}
                            totalDocuments={total}
                            isLoading={false}
                            hasMore={hasMore}
                            onLoadMore={loadMore}
                            onClickDocument={setSelectedDocument}
                            selectedDocumentId={selectedDocument?.id}
                        />
                    </div>
                </DocumentWorkspace>
            </div>
        </div>
    )
}
