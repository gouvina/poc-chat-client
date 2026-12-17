export function DotLoading() {
    return (
        <div className="flex items-center gap-1 py-2">
            <span className="loading-dot h-1.5 w-1.5 rounded-full bg-bg-loader" />
            <span className="loading-dot h-1.5 w-1.5 rounded-full bg-bg-loader" style={{ animationDelay: "150ms" }} />
            <span className="loading-dot h-1.5 w-1.5 rounded-full bg-bg-loader" style={{ animationDelay: "300ms" }} />
        </div>
    )
}
