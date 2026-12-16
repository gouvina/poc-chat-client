"use client"

import { createConversation } from "@/app/api/services/conversations/conversations.client"
import { useAuth } from "@/app/context/AuthContext"
import { SenderType } from "@/app/types/message"
import { useTranslations } from "next-intl"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function ChatClientPage() {
    const t = useTranslations('Chat')
    const router = useRouter()
    const { user, isLoading: isAuthLoading } = useAuth()

    const [input, setInput] = useState("")
    const [isSending, setIsSending] = useState(false)

    async function sendMessage() {
        const trimmedInput = input.trim()

        if (!trimmedInput || !user || isSending) {
            return
        }

        setIsSending(true)

        const createConversationUser = { id: user.id, email: user.email }

        try {
            const conversation = await createConversation(
                createConversationUser,
                trimmedInput,
                { content: trimmedInput, sender: SenderType.USER }
            )

            router.push(`/chat/${conversation.id}`)
        } catch (err) {
            console.error(t("errors.messageSendFail"), err)
            setIsSending(false)
        }
    }

    if (isAuthLoading) {
        return (
            <div className="flex h-full min-w-0 flex-1 items-center justify-center bg-bg text-sm text-text-tertiary">
                {t('loading')}
            </div>
        )
    }

    return (
        <div className="flex h-full min-w-0 flex-1 items-center justify-center bg-bg">
            <div className="w-full max-w-2xl px-6">
                <div className="
                    flex items-center gap-2
                    rounded-2xl border border-border
                    bg-bg-secondary px-4 py-3
                ">
                    <input
                        className="
                            flex-1 bg-transparent text-sm text-text-secondary outline-none placeholder:text-text-placeholder-dim 
                            disabled:cursor-not-allowed disabled:opacity-60 
                        "
                        placeholder={t('messagePlaceholder')}
                        value={input}
                        disabled={isSending}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                e.preventDefault()
                                void sendMessage()
                            }
                        }}
                    />

                    <button
                        type="button"
                        className="
                            flex items-center justify-center
                            rounded-full w-9 h-9 text-sm text-text-on-accent
                            bg-accent hover:bg-accent-hover 
                            disabled:opacity-40 disabled:hover:bg-accent disabled:cursor-not-allowed
                        "
                        disabled={!input.trim() || isSending}
                        onClick={sendMessage}
                    >
                        <span className="leading-none -translate-y-0.5 translate-x-[1.5px]">↑</span>
                    </button>
                </div>
            </div>
        </div>
    )
}
