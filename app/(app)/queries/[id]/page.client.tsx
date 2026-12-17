"use client"

import { DocumentWorkspace } from "@/app/(app)/documents/components/DocumentWorkspace"
import { Query } from "@/app/types/queries"
import { Document } from "@/app/types/document"
import { useTranslations } from "next-intl"
import { useState } from "react"
import { FileText } from "lucide-react";

type Props = {
    initialQuery: Query
}

export default function QueryClientPage({ initialQuery }: Props) {
    const t = useTranslations('Query')
    const [selectedDocument, setSelectedDocument] = useState<Document | null>(null)

    return (
        <DocumentWorkspace document={selectedDocument} onCloseViewer={() => setSelectedDocument(null)}>
            <main className="flex min-h-0 flex-1 flex-col overflow-y-auto small-scrollbar px-6 py-6">
                <div className="relative mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8">

                    <div className="flex justify-end">
                        <div className="
                            max-w-[80%]
                            rounded-2xl bg-bg-muted
                            px-5 py-3
                            text-sm leading-6
                            text-text-primary
                        ">
                            {initialQuery.question}
                        </div>
                    </div>

                    {/* ANSWER */}
                    <div>
                        <div className="
                            whitespace-pre-wrap
                            text-sm leading-7
                            text-text-emphasis
                        ">
                            {initialQuery.answer}
                        </div>

                        {initialQuery.keywords?.length > 0 && (
                            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
                                <span className="text-text-tertiary">
                                    Keywords:
                                </span>

                                {initialQuery.keywords.map((keyword) => (
                                    <span
                                        key={keyword}
                                        className="
                                            rounded-full
                                            bg-bg-raised
                                            px-2.5 py-1
                                            text-text-accent
                                        "
                                    >
                                        {keyword}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* DOCUMENTS */}
                    <div className="flex flex-col gap-3">
                        <div className="
                            border-t border-border
                            mt-6 pt-4
                            text-sm font-medium
                            text-text-accent
                        ">
                            {t('documents')}
                        </div>

                        <div className="flex flex-col gap-2">
                            {initialQuery.documents.map((document) => (
                                <button
                                    key={document.id}
                                    type="button"
                                    onClick={() => setSelectedDocument(document)}
                                    className="
                                        flex w-full items-center
                                        rounded-xl
                                        border border-border-raised
                                        bg-bg-control
                                        px-3 py-1
                                        text-left text-sm
                                        text-text-emphasis
                                        hover:bg-hover-raised
                                    "
                                >
                                    <FileText className="mr-3 size-4" />

                                    <span>
                                        {`${t('document')} ${document.id} (${t('roll')} ${document.roll.id}, ${t('page')} ${document.page})`}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </main>
        </DocumentWorkspace >
    )
}
