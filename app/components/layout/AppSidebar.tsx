"use client";

import { usePathname, useRouter } from "next/navigation";
import type { User } from "../../types/user";
import { ConversationList } from "../../(app)/chat/components/ConversationList";
import { Section, sectionRoutes } from "@/app/types/app";
import { useTranslations } from "next-intl";
import { OptionsMenu } from "./OptionsMenu";
import { QueryList } from "../../(app)/queries/components/QueryList";
import { useEffect, useRef } from "react";

export type AppSidebarProps = {
    activeSection: Section
    user: User | null;
    onLogout: () => void;
    isDark: boolean;
    onToggleTheme: () => void;
};

export function AppSidebar({
    activeSection,
    user,
    onLogout,
    isDark,
    onToggleTheme,
}: AppSidebarProps) {
    const t = useTranslations("Sidebar")
    const router = useRouter()
    const pathname = usePathname()

    const lastSectionRoutes = useRef<Partial<Record<Section, string>>>({})

    useEffect(() => {
        if (pathname.startsWith("/queries/")) {
            lastSectionRoutes.current.queries = pathname
        }

        if (pathname.startsWith("/chat/")) {
            lastSectionRoutes.current.chat = pathname
        }

        if (pathname.startsWith("/documents/")) {
            lastSectionRoutes.current.documents = pathname
        }
    }, [pathname])

    const navigateToSection = (section: Section) => {
        const lastRoute = lastSectionRoutes.current[section]

        router.push(lastRoute ?? sectionRoutes[section]);
    }

    return (
        <aside className="flex min-h-0 w-52 shrink-0 flex-col border-r border-border bg-bg-accent p-3">
            <nav className="mb-3 space-y-1">
                <button
                    type="button"
                    onClick={() => navigateToSection("queries")}
                    className={`w-full rounded-md px-3 py-2 text-left text-sm ${activeSection === "queries"
                        ? "bg-bg-accent-light text-text-primary"
                        : "text-text-accent hover:bg-hover-subtle"
                        }`
                    }
                >
                    {t('queries')}
                </button>

                <button
                    type="button"
                    onClick={() => navigateToSection("chat")}
                    className={`w-full rounded-md px-3 py-2 text-left text-sm ${activeSection === "chat"
                        ? "bg-bg-accent-light text-text-primary"
                        : "text-text-accent hover:bg-hover-subtle"
                        }`
                    }
                >
                    {t('chat')}
                </button>

                <button
                    type="button"
                    onClick={() => navigateToSection("documents")}
                    className={`w-full rounded-md px-3 py-2 text-left text-sm ${activeSection === "documents"
                        ? "bg-bg-accent-light text-text-primary"
                        : "text-text-accent hover:bg-hover-subtle"
                        }`
                    }
                >
                    {t('documents')}
                </button>
            </nav>

            <div className="mb-3 border-t border-border" />

            {activeSection === "chat" && (<ConversationList />)}

            {activeSection === "queries" && (<QueryList />)}

            {activeSection === "documents" && (<div className="flex-1" />)}

            <div className="-mx-3 -mb-3">
                <OptionsMenu
                    user={user}
                    isDark={isDark}
                    onLogout={onLogout}
                    onToggleTheme={onToggleTheme}
                />
            </div>
        </aside>
    );
}
