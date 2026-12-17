"use client";

import { Message, SenderType } from "@/app/types/message";
import { useTranslations } from "next-intl";

export type MessageThreadProps = {
  messages: Message[];
  isAwaitingAssistant: boolean;
  emptyHint?: string;
};

export function MessageThread({
  messages,
  isAwaitingAssistant,
  emptyHint,
}: MessageThreadProps) {
  const t = useTranslations('Chat')
  const sortedMessages = [...messages].sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())

  return (
    <div className="flex-1 overflow-y-auto p-4">
      {sortedMessages.length === 0 ? (
        <div className="flex h-full items-center justify-center">
          <p className="text-base text-text-hint">
            {emptyHint ?? t('emptyMessageHint')}
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {sortedMessages.map((message) => (
            <div key={message.id} className={`flex ${message.sender === SenderType.USER ? "justify-end" : "justify-start"}`}>
              <div className={`
                  max-w-[75%] break-words rounded-2xl px-4 py-2
                  ${message.sender === SenderType.USER
                  ? "text-sm bg-bg-primary text-text-on-primary"
                  : "border border-border-subtle bg-bg-accent text-sm text-text-bubble"
                }
                `}>
                {message.content}
              </div>
            </div>
          )
          )}
          {isAwaitingAssistant ? (
            <div className="flex justify-start">
              <div className="animate-pulse rounded-2xl border border-border bg-bg-accent px-4 py-2 text-sm text-text-tertiary">
                …
              </div>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
