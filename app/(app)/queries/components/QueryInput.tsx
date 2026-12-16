"use client"

import { useTranslations } from "next-intl";
import { useState } from "react";

const MAX_KEYWORD_LENGTH = 20

type QueryInputProps = {
    onSubmit: (question: string, keywords: string[]) => void
}

export function QueryInput({ onSubmit }: QueryInputProps) {
    const t = useTranslations('Query')
    const [question, setQuestion] = useState("")
    const [keywordInput, setKeywordInput] = useState("")
    const [keywords, setKeywords] = useState<string[]>([])
    const [isQuestionMultiline, setIsQuestionMultiline] = useState(false)
    const [isSubmitting, setIsSubmitting] = useState(false)

    const addKeyword = () => {
        const keyword = keywordInput.trim()

        if (!keyword || keywords.includes(keyword) || keywords.length === MAX_KEYWORD_LENGTH) return

        setKeywords((current) => [...current, keyword])
        setKeywordInput("")
    }

    const removeKeyword = (keyword: string) => {
        setKeywords((current) => current.filter((item) => item !== keyword))
    }

    const handleKeywordKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Enter") {
            event.preventDefault()
            addKeyword()
        }
    }

    const handleQuestionChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
        const textarea = event.target

        textarea.style.height = "auto"

        const maxHeight = 360
        const height = Math.min(textarea.scrollHeight, maxHeight)

        textarea.style.height = `${height}px`
        textarea.style.overflowY = textarea.scrollHeight > maxHeight ? "auto" : "hidden"

        setIsQuestionMultiline(height > 48)
        setQuestion(textarea.value)
    }

    const handleSubmit = async () => {
        if (!question.trim() || isSubmitting) return

        setIsSubmitting(true)

        try {
            await onSubmit(question, keywords)
        } catch (error) {
            console.error("There was an error submiting: ", error)
            setIsSubmitting(false)
        }
    }

    return (
        <div className="relative w-full">
            <div className="flex items-center gap-3">
                <div className="relative min-w-0 w-full flex-1">
                    <textarea
                        value={question}
                        onChange={handleQuestionChange}
                        placeholder={t('questionInput')}
                        rows={1}
                        className="
                            block w-full resize-none
                            min-h-12 max-h-[360px]
                            overflow-y-hidden small-scrollbar
                            rounded-2xl
                            border border-border
                            bg-bg-secondary
                            px-5 py-3 pr-20
                            text-sm leading-6
                            text-text-primary
                            placeholder:text-text-placeholder
                            outline-none
                        "
                    />
                    <button
                        type="button"
                        onClick={handleSubmit}
                        disabled={!question.trim() || isSubmitting}
                        aria-label={t('aria-label.sendQuestion')}
                        className={`
                            absolute right-3 mr-1
                            flex items-center justify-center
                            ${isQuestionMultiline ? "bottom-3" : "top-1/2 -translate-y-1/2"}
                            rounded-full w-9 h-9
                            text-sm font-medium
                            bg-accent text-text-on-accent
                            hover:bg-accent-hover
                            disabled:cursor-not-allowed
                            disabled:opacity-40
                        `}
                    >
                        <span className="leading-none -translate-y-0.5 translate-x-[1.5px]">↑</span>
                    </button>
                </div>
            </div>

            <div className="absolute left-0 right-0 top-full mt-3">
                <div className="flex min-w-0 items-start gap-2">
                    <div className="shrink-0">
                        <div className="flex h-9 items-center rounded-full border border-border bg-bg-secondary px-3">
                            <input
                                value={keywordInput}
                                onChange={(event) => setKeywordInput(event.target.value)}
                                onKeyDown={handleKeywordKeyDown}
                                placeholder={t('keywordsPlaceholder')}
                                className="
                                    min-w-0 flex-1
                                    bg-transparent
                                    text-xs text-text-secondary
                                    outline-none
                                    placeholder:text-text-placeholder
                                "
                            />

                            <button
                                type="button"
                                onClick={addKeyword}
                                aria-label={t('aria-label.addKeyword')}
                                className={`
                                    ml-1
                                    flex h-5 w-5 shrink-0
                                    items-center justify-center
                                    rounded-full
                                    text-sm leading-none
                                    text-text-tertiary
                                    transition-colors
                                    hover:bg-hover-strong
                                    hover:text-text-emphasis
                                    ${keywordInput.trim() ? "opacity-100" : "pointer-events-none opacity-0"}
                                `}
                            >
                                +
                            </button>
                        </div>
                    </div>

                    {keywords.length > 0 && (
                        <div className="min-w-0 flex-1 pt-1">
                            <div className="flex flex-wrap items-center gap-2">
                                {keywords.map((keyword) => (
                                    <span
                                        key={keyword}
                                        className="
                                            flex shrink-0 items-center gap-1.5
                                            rounded-full
                                            bg-bg-tertiary px-3 py-1.5
                                            text-xs text-text-secondary
                                        "
                                    >
                                        {keyword}

                                        <button
                                            type="button"
                                            onClick={() => removeKeyword(keyword)}
                                            aria-label={`${t('aria-label.remove')} ${keyword}`}
                                            className="
                                                text-text-tertiary
                                                hover:text-text-emphasis
                                            "
                                        >
                                            ×
                                        </button>
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
