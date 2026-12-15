import { getConversation } from "@/app/api/services/conversations/conversations.server"
import ConversationClientPage from "./page.client"
import { ApiError } from "@/app/api/client"
import { redirect } from "next/navigation"

type Props = {
    params: Promise<{
        id: string
        auth?: string
    }>
    searchParams: Promise<{
        auth?: string
    }>
}

export default async function ConversationPage({ params, searchParams }: Props) {
    const [{ id }, { auth }] = await Promise.all([params, searchParams])

    if (auth === "expired") {
        return null
    }

    let conversation: Awaited<ReturnType<typeof getConversation>>

    try {
        conversation = await getConversation(id)
    } catch (error) {
        if (
            error instanceof ApiError &&
            [400, 404].includes(error.status)
        ) {
            redirect("/chat")
        }

        throw error
    }

    return (
        <ConversationClientPage
            key={id}
            initialConversation={conversation}
        />
    )
}
