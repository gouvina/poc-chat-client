"use client"

import { Document } from "@/app/types/document"
import { useTranslations } from "next-intl"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useEffect, useRef, useState } from "react"

type SortColumn = "id" | "page" | "rollNumber" | "score"
type SortOrder = "ASC" | "DESC"

type DocumentsTableProps = {
    documents: Document[]
    totalDocuments: number
    selectedDocumentId?: number | null
    onClickDocument?: (document: Document) => void
    isLoading?: boolean
    hasMore?: boolean
    onLoadMore?: () => void
}

export function DocumentsTable({
    documents,
    totalDocuments,
    selectedDocumentId = null,
    onClickDocument = (_) => { return },
    isLoading = false,
    hasMore = false,
    onLoadMore,
}: DocumentsTableProps) {
    const t = useTranslations("Documents.Table")
    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()

    const [currentPage, setCurrentPage] = useState(1)
    const [pageSize, setPageSize] = useState(1)
    const [sortBy, setSortBy] = useState<SortColumn>("id")
    const [sortOrder, setSortOrder] = useState<SortOrder>("ASC")

    const containerRef = useRef<HTMLDivElement>(null)
    const tableHeaderRef = useRef<HTMLTableSectionElement>(null)
    const tableRowRef = useRef<HTMLTableRowElement>(null)
    const paginationRef = useRef<HTMLDivElement>(null)

    // Calculate Page Size
    useEffect(() => {
        const container = containerRef.current

        if (!container) return

        const calculatePageSize = () => {
            const containerHeight = container.clientHeight
            const headerHeight = tableHeaderRef.current?.offsetHeight ?? 0
            const rowHeight = tableRowRef.current?.offsetHeight ?? 0
            const paginationHeight = paginationRef.current?.offsetHeight ?? 0

            if (!rowHeight) return

            const availableHeight = containerHeight - headerHeight - paginationHeight - 12

            const rowsThatFit = Math.max(1, Math.floor(availableHeight / rowHeight))

            setPageSize(rowsThatFit)
        }

        calculatePageSize()

        const observer = new ResizeObserver(calculatePageSize)
        observer.observe(container)

        return () => observer.disconnect()
    }, [documents, isLoading])

    useEffect(() => {
        setCurrentPage(1)
    }, [pageSize, totalDocuments])


    const loadedPages = Math.ceil(documents.length / pageSize)

    const totalPages = Math.max(1, Math.ceil(totalDocuments / pageSize))

    useEffect(() => {
        const prefetchPage = loadedPages - 1

        if (hasMore && currentPage >= prefetchPage && onLoadMore) {
            onLoadMore()
        }
    }, [currentPage, loadedPages, hasMore, onLoadMore])

    const startIndex = (currentPage - 1) * pageSize
    const paginateDocuments = documents.slice(
        startIndex,
        startIndex + pageSize,
    )

    const handleColumnSort = (column: SortColumn) => {
        const params = new URLSearchParams(searchParams.toString())

        const nextOrder = sortBy === column && sortOrder === "ASC" ? "DESC" : "ASC"

        setCurrentPage(1)
        setSortBy(column)
        setSortOrder(nextOrder)
        params.set("sortBy", column)
        params.set("sortOrder", nextOrder)

        const queryString = params.toString()
        router.push(queryString ? `${pathname}?${queryString}` : pathname)
    }

    const SortButton = ({ column }: { column: SortColumn }) => {
        const isSorted = sortBy === column

        return (
            <button
                type="button"
                onClick={() => handleColumnSort(column)}
                aria-label={`${t('sortBy')} ${t(`rowHeaders.${column}`)}`}
                className={`
                    ml-1 inline-flex h-4 w-4 items-center justify-center
                    transition-opacity
                    ${isSorted
                        ? "opacity-100"
                        : "opacity-0 group-hover:opacity-100"
                    }
                `}
            >
                <span className={`
                    block h-0 w-0
                    border-l-[4px] border-r-[4px] border-l-transparent border-r-transparent
                    border-b-[5px]
                    ${isSorted
                        ? "border-b-[#aaaaaa]"
                        : "border-b-[#777777]"
                    }
                    ${isSorted && sortOrder === "DESC"
                        ? "rotate-180"
                        : ""
                    }
                `} />
            </button>
        )
    }

    const goToPage = (page: number) => {
        setCurrentPage(Math.min(Math.max(page, 1), totalDocuments))
    }

    return (
        <div ref={containerRef} className="flex h-full min-h-0 w-full flex-col">
            {isLoading ? (
                <div className="flex min-h-40 flex-1 items-center justify-center rounded-lg border border-gray-200 dark:border-[#2e2e2e]">
                    <div className="flex item-center gap-3 text-sm text-gray-400 dark:text-[#888888]">
                        <div className="h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-gray-300 border-t-gray-600 dark:border-[#444444] dark:border-t-[#aaaaaa]" />
                        <span>{t('loading')}</span>
                    </div>
                </div>
            ) : (
                <>
                    {/* Table */}
                    <div className="w-full overflow-x-auto small-scrollbar rounded-lg border border-gray-200 dark:border-[#2e2e2e]">
                        <table className="w-full whitespace-nowrap text-left text-sm">
                            <thead ref={tableHeaderRef} className="bg-gray-50 dark:bg-[#2e2e2e]">
                                <tr>
                                    <th className="group px-4 py-3 font-medium text-gray-600 dark:text-[#aaaaaa]">
                                        <div className="flex items-center">
                                            {t('rowHeaders.id')}
                                            <SortButton column="id" />
                                        </div>
                                    </th >
                                    <th className="group px-4 py-3 font-medium text-gray-600 dark:text-[#aaaaaa]">
                                        <div className="flex items-center">
                                            {t('rowHeaders.rollNumber')}
                                            <SortButton column="rollNumber" />
                                        </div>
                                    </th>
                                    <th className="group px-4 py-3 font-medium text-gray-600 dark:text-[#aaaaaa]">
                                        <div className="flex items-center">
                                            {t('rowHeaders.page')}
                                            <SortButton column="page" />
                                        </div>
                                    </th>
                                    <th className="px-4 py-3 font-medium text-gray-600 dark:text-[#aaaaaa]">
                                        {t('rowHeaders.version')}
                                    </th>
                                    <th className="group px-4 py-3 font-medium text-gray-600 dark:text-[#aaaaaa]">
                                        <div className="flex items-center">
                                            {t('rowHeaders.score')}
                                            <SortButton column="score" />
                                        </div>
                                    </th>
                                    <th className="px-4 py-3 font-medium text-gray-600 dark:text-[#aaaaaa]">
                                        {t('rowHeaders.rollName')}
                                    </th>
                                    <th className="px-4 py-3 font-medium text-gray-600 dark:text-[#aaaaaa]">
                                        {t('rowHeaders.text')}
                                    </th>
                                </tr >
                            </thead >

                            <tbody className="divide-y divide-gray-100 dark:divide-[#2e2e2e]">
                                {paginateDocuments.map((document, index) => (
                                    <tr
                                        key={document.id}
                                        ref={index === 0 ? tableRowRef : undefined}
                                        className={`${document.id === selectedDocumentId ? "bg-gray-200 dark:bg-[#2a2a2a] dark:hover:bg[#2a2a2a]" : "hover:bg-gray-50 dark:hover:bg-[#222222]"}`}
                                        onClick={() => onClickDocument(document)}
                                    >
                                        <td className="px-4 py-3 text-gray-800 dark:text-[#dddddd]">
                                            {document.id}
                                        </td>
                                        <td className="px-4 py-3 text-gray-600 dark:text-[#aaaaaa]">
                                            {document.roll.id}
                                        </td>
                                        <td className="px-4 py-3 text-gray-600 dark:text-[#aaaaaa]">
                                            {document.page ?? "—"}
                                        </td>
                                        <td className="px-4 py-3 text-gray-600 dark:text-[#aaaaaa]">
                                            {document.version ?? "—"}
                                        </td>
                                        <td className="px-4 py-3 text-gray-600 dark:text-[#aaaaaa]">
                                            {document.score ?? "—"}
                                        </td>
                                        <td className="px-4 py-3 text-gray-600 dark:text-[#aaaaaa]">
                                            {document.roll?.name ?? "—"}
                                        </td>
                                        <td className="max-w-md px-4 py-3 text-gray-600 dark:text-[#aaaaaa]">
                                            <p className="truncate">
                                                {document.text ?? "—"}
                                            </p>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table >
                    </div>

                    {/* Pagination Controls */}
                    <div ref={paginationRef} className="mt-3 flex shrink-0 items-center justify-between">
                        <p className="text-xs text-gray-400 dark:text-[#777777]">
                            {documents.length === 0
                                ? t('noDocuments')
                                : `${startIndex + 1}-${Math.min(
                                    startIndex + pageSize,
                                    documents.length,
                                )} ${t('of')} ${totalDocuments}`}
                        </p>

                        <div className="flex items-center gap-1">
                            <button
                                type="button"
                                onClick={() => goToPage(currentPage - 1)}
                                disabled={currentPage === 1}
                                className="rounded-md px-2.5 py-1.5 text-xs text-gray-600 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40 dark:text-[#aaaaaa] dark:hover:bg-[#222222]"
                            >
                                {t('previous')}
                            </button>

                            <span className="px-2 text-xs text-gray-500 dark:text-[#888888]">
                                {currentPage} / {totalPages}
                            </span>

                            <button
                                type="button"
                                onClick={() => goToPage(currentPage + 1)}
                                disabled={currentPage === totalPages}
                                className="rounded-md px-2.5 py-1.5 text-xs text-gray-600 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40 dark:text-[#aaaaaa] dark:hover:bg-[#222222]"
                            >
                                {t('next')}
                            </button>
                        </div>
                    </div>
                </>
            )}
        </div >
    )
}
