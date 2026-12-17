"use client"

import { Document } from "@/app/types/document"
import { useTranslations } from "next-intl"
import { useEffect, useState } from "react"

type DocumentViewerProps = {
    document: Document
    onClose: () => void
    showMetadata?: boolean
}

export function DocumentViewer({
    document,
    onClose,
    showMetadata = false
}: DocumentViewerProps) {
    const t = useTranslations('Documents.Table')
    const [displayedDocument, setDisplayedDocument] = useState(document)
    const [isFadingIn, setIsFadingIn] = useState(true)

    const isSwitching = document.id !== displayedDocument.id
    // Fade out as soon as a different document is requested, without an extra state update
    const isVisible = isFadingIn && !isSwitching

    // Step 1: after the fade-out, swap the content in and keep it hidden
    useEffect(() => {
        if (!isSwitching) return

        const timeout = setTimeout(() => {
            setIsFadingIn(false)
            setDisplayedDocument(document)
        }, 150)

        return () => clearTimeout(timeout)
    }, [document, isSwitching])

    // Step 2: once the hidden content has rendered, fade it in on the next frame.
    // Kept separate so the swap in step 1 re-running this component can't cancel it.
    useEffect(() => {
        if (isFadingIn) return

        const frame = requestAnimationFrame(() => setIsFadingIn(true))

        return () => cancelAnimationFrame(frame)
    }, [isFadingIn, displayedDocument.id])

    return (
        <div className="flex h-full min-h-0 flex-col border-l border-border bg-bg">
            <div
                className={`
                    flex min-h-0 flex-1 flex-col
                    transition-opacity ease-in-out
                    ${isVisible ? "duration-200 opacity-100" : "duration-120 opacity-0"}
                `}
            >
                <div className="flex shrink-0 items-center justify-between border-b border-border px-5 py-4">
                    <h2 className="text-lg font-semibold text-text-primary">
                        {`${t('document')} ${displayedDocument.id} (${t('roll')} ${displayedDocument.roll.id}, ${t('page')} ${displayedDocument.page})`}
                    </h2>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close document"
                        className="rounded-md px-2 py-1 text-sm text-text-tertiary transition-colors hover:bg-hover hover:text-text-emphasis"
                    >
                        ✕
                    </button>
                </div>

                {showMetadata && (
                    <div className="flex shrink-0 flex-wrap gap-x-5 gap-y-2 border-b border-border px-5 py-3 text-xs">
                        {displayedDocument.roll?.name && (
                            <div>
                                <span className="text-text-placeholder">
                                    {t('rowHeaders.rollName')}
                                </span>
                                <span className="ml-1.5 text-text-accent">
                                    {displayedDocument.roll.name}
                                </span>
                            </div>
                        )}

                        {displayedDocument.page != null && (
                            <div>
                                <span className="text-text-placeholder">
                                    {t('rowHeaders.page')}
                                </span>
                                <span className="ml-1.5 text-text-accent">
                                    {displayedDocument.page}
                                </span>
                            </div>
                        )}

                        {displayedDocument.version != null && (
                            <div>
                                <span className="text-text-placeholder">
                                    {t('rowHeaders.version')}
                                </span>
                                <span className="ml-1.5 text-text-accent">
                                    {displayedDocument.version}
                                </span>
                            </div>
                        )}

                        {displayedDocument.score != null && (
                            <div>
                                <span className="text-text-placeholder">
                                    {t('rowHeaders.score')}
                                </span>
                                <span className="ml-1.5 text-text-accent">
                                    {displayedDocument.score}
                                </span>
                            </div>
                        )}
                    </div>
                )}

                <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5 small-scrollbar">
                    <p className="whitespace-pre-wrap text-sm leading-6 text-text-secondary">
                        {displayedDocument.text ?? "No text available."}
                    </p>
                </div>
            </div>
        </div>
    )
}
