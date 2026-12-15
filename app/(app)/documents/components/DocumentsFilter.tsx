"use client"

import { Search, ListFilter, Trash, ChevronLeft, ChevronRight } from "lucide-react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useState } from "react"

export function DocumentsFilter() {
    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()

    const [text, setText] = useState("")
    const [version, setVersion] = useState("")
    const [roll, setRoll] = useState("")
    const [score, setScore] = useState("")
    const [scoreOperator, setScoreOperator] = useState<"<" | ">">("<")

    function applyFilters() {
        const params = new URLSearchParams(searchParams.toString())

        params.delete("text")
        params.delete("version")
        params.delete("rollId")
        params.delete("scoregt")
        params.delete("scorelt")

        if (text.trim()) {
            params.set("text", text.trim())
        }

        if (version !== "") {
            params.set("version", version)
        }

        if (roll !== "") {
            params.set("rollId", roll)
        }

        if (score !== "") {
            params.set(scoreOperator === "<" ? "scorelt" : "scoregt", score)
        }

        const queryString = params.toString()
        router.push(queryString ? `${pathname}?${queryString}` : pathname)
    }

    function clearFilters() {
        setText("")
        setVersion("")
        setRoll("")
        setScore("")
    }

    return (
        <div className="flex w-full justify-self-end items-center gap-3 rounded-md p-2 bg-bg-secondary">
            {/* Text search */}
            <div className="relative min-w-0 flex-1 mr-3">
                <Search
                    size={15}
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 text-text-tertiary"
                />

                <input
                    type="text"
                    placeholder="Search document text..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    className="h-8 w-full rounded-md border border-border bg-bg-field pl-8 pr-2 text-sm text-text-emphasis outline-none focus:border-border-focus-subtle placeholder:text-text-tertiary"
                />
            </div>

            {/* Version */}
            <div className="flex shrink-0 items-center gap-1.5">
                <span className="text-sm text-text-tertiary">
                    Version
                </span>
                <input
                    type="number"
                    min="0"
                    value={version}
                    onChange={(e) => setVersion(e.target.value)}
                    className="
                        h-7 w-9 rounded-md border border-border 
                        bg-bg-field px-1.5 text-sm text-text-emphasis outline-none 
                        focus:border-border-focus-subtle 
                       "
                />
            </div>

            {/* Roll */}
            <div className="flex shrink-0 items-center gap-1.5">
                <span className="text-sm text-text-tertiary">
                    Roll
                </span>
                <input
                    type="number"
                    min="0"
                    value={roll}
                    onChange={(e) => setRoll(e.target.value)}
                    className="
                        h-7 w-9 rounded-md border border-border 
                        bg-bg-field px-1.5 text-sm text-text-emphasis outline-none 
                        focus:border-border-focus-subtle 
                       "
                />
            </div>

            {/* Score */}
            <div className="flex shrink-0 items-center gap-1.5">
                <span className="text-sm text-text-tertiary">
                    Score
                </span>

                <button
                    type="button"
                    onClick={() =>
                        setScoreOperator((prev) => prev === "<" ? ">" : "<")
                    }
                    aria-label="Toggle score comparison operator"
                    className="
                        flex h-6 w-6 items-center justify-center rounded-md
                        border border-border-chip bg-bg-chip text-text-accent 
                        transition-colors hover:bg-hover-chip hover:text-text-emphasis 
                        hover:border-border-chip-hover"
                >
                    {scoreOperator === "<" ? (
                        <ChevronLeft size={16} strokeWidth={2} />
                    ) : (
                        <ChevronRight size={16} strokeWidth={2} />
                    )}
                </button>

                <input
                    type="number"
                    min="0"
                    max="100"
                    value={score}
                    onChange={(e) => setScore(e.target.value)}
                    className="
                        h-7 w-11 rounded-md border border-border 
                        bg-bg-field px-1.5 text-sm text-text-emphasis outline-none 
                        focus:border-border-focus-subtle 
                       "
                />
            </div>

            {/* Apply filters */}
            <button
                type="button"
                aria-label="Apply filters"
                title="Apply filters"
                onClick={applyFilters}
                className="
                    flex h-8 w-8 shrink-0 items-center justify-center rounded-md 
                    text-text-tertiary transition-colors 
                    hover:bg-hover-muted hover:text-text-emphasis 
                   "
            >
                <ListFilter size={17} strokeWidth={1.8} />
            </button>

            {/* Clear filters */}
            <button
                type="button"
                aria-label="Clear filters"
                title="Clear filters"
                onClick={clearFilters}
                className="
                    -ml-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-md 
                    text-text-tertiary transition-colors 
                    hover:bg-hover-muted hover:text-error 
                   "
            >
                <Trash size={16} strokeWidth={1.8} />
            </button>
        </div>
    )
}
