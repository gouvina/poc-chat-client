"use client"

import { MessageThread } from "@/app/(app)/chat/components/MessageThread";
import { useAuth } from "@/app/context/AuthContext";
import { Conversation } from "@/app/types/conversation";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";
import { sendMessage as sendMessageApi } from "@/app/api/services/messages"

const MAX_INPUT_LINES = 5

type Props = {
    initialConversation: Conversation
}

export default function ConversationClientPage({ initialConversation }: Props) {
    const t = useTranslations('Chat')
    const { isLoading: isAuthLoading } = useAuth();

    const [conversation, setConversation] = useState<Conversation>(initialConversation)
    const [input, setInput] = useState("")
    const [isAwaitingAssistant, setIsAwaitingAssistant] = useState(false)
    const [inputContainerHeight, setInputContainerHeight] = useState(0)

    const conversationId = initialConversation.id

    const messagesContainerRef = useRef<HTMLDivElement>(null)
    const inputRef = useRef<HTMLTextAreaElement>(null)
    const inputContainerRef = useCallback((element: HTMLDivElement | null) => {
        if (!element) return

        setInputContainerHeight(element.getBoundingClientRect().height)
    }, [])

    // Return focus to input after message sent
    useEffect(() => {
        if (!isAwaitingAssistant) {
            inputRef.current?.focus()
        }
    }, [isAwaitingAssistant])

    // Scroll message thread to last message
    useEffect(() => {
        const container = messagesContainerRef.current

        if (!container) return

        container.scrollTop = container.scrollHeight
    }, [conversation?.messages])

    async function sendMessage() {
        const trimmedInput = input.trim()

        if (!trimmedInput) {
            return
        }

        inputRef.current?.style.setProperty("height", "auto")
        setIsAwaitingAssistant(true)


        try {
            setInput("")
            const message = await sendMessageApi(conversationId, trimmedInput)
            setConversation((prev) => prev ? { ...prev, messages: [...prev.messages, message] } : prev)

            window.dispatchEvent(
                new CustomEvent("conversation-updated", {
                    detail: { conversationId }
                })
            )
        } catch (err) {
            setInput(trimmedInput)
            console.error(t('errors.messageSendFail'), err)
        } finally {
            setIsAwaitingAssistant(false)
        }
    }

    if (isAuthLoading) {
        return (
            <div className="flex h-full min-w-0 flex-1 items-center justify-center bg-bg text-sm text-text-tertiary">
                {t('loading')}
            </div>
        );
    }

    return (
        <div className="relative flex h-full min-w-0 flex-1 bg-bg">
            <div ref={messagesContainerRef} className="flex min-h-0 min-w-0 flex-1 overflow-y-auto small-scrollbar">
                <main className="mx-auto w-[60%] min-w-0">
                    <MessageThread
                        messages={conversation.messages}
                        isAwaitingAssistant={isAwaitingAssistant}
                    />
                    <div style={{ height: inputContainerHeight }} />
                </main>

                <div className="pointer-events-none absolute inset-x-0 bottom-0">
                    <div ref={inputContainerRef} className="mx-auto w-[60%] pb-4">
                        <div className="pointer-events-auto flex items-end gap-2 rounded-xl bg-bg-accent px-4 py-2">
                            <textarea
                                ref={inputRef}
                                rows={1}
                                value={input}
                                disabled={isAwaitingAssistant}
                                placeholder={
                                    isAwaitingAssistant
                                        ? t('messageWaiting')
                                        : t('messagePlaceholder')
                                }
                                onChange={(e) => {
                                    setInput(e.target.value)

                                    const lineHeight = parseFloat(
                                        getComputedStyle(e.target).lineHeight
                                    )
                                    const maxHeight = lineHeight * MAX_INPUT_LINES

                                    e.target.style.height = "auto"
                                    e.target.style.height = `${Math.min(e.target.scrollHeight, maxHeight)}px`
                                }}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        e.preventDefault();
                                        void sendMessage();
                                    }
                                }}
                                className="
                                    flex-1 resize-none mb-1
                                    bg-transparent pr-2 text-sm outline-none
                                    overflow-y-auto small-scrollbar
                                    text-text-secondary placeholder:text-text-placeholder-dim 
                                    disabled:cursor-not-allowed disabled:opacity-60 
                                "
                            />

                            <button
                                className="rounded-lg bg-bg-primary px-3 py-1 text-sm text-text-button hover:bg-bg-primary-hover disabled:opacity-40"
                                disabled={
                                    !input.trim() ||
                                    isAwaitingAssistant
                                }
                                onClick={() => void sendMessage()}
                            >
                                ↑
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
