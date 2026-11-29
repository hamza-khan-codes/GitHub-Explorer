export default function RepositorySkeleton({ count = 4 }) {
    return (
        <div className="grid gap-4 ">
            {Array.from({ length: count }).map((_, index) => (
                <div
                    key={index}
                    className="animate-pulse rounded-xl border border-border bg-surface p-5"
                >
                    {/* Header */}
                    <div className="mb-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="h-9 w-9 rounded-lg bg-surface-hover" />

                            <div className="space-y-2">
                                <div className="h-3 w-36 rounded bg-surface-hover" />
                                <div className="h-2.5 w-24 rounded bg-surface-hover" />
                            </div>
                        </div>

                        <div className="h-8 w-8 rounded-lg bg-surface-hover" />
                    </div>

                    {/* Description */}
                    <div className="mb-4 space-y-2">
                        <div className="h-3 w-full rounded bg-surface-hover" />
                        <div className="h-3 w-4/5 rounded bg-surface-hover" />
                    </div>

                    {/* Topics */}
                    <div className="mb-4 flex gap-2">
                        <div className="h-6 w-16 rounded-full bg-surface-hover" />
                        <div className="h-6 w-20 rounded-full bg-surface-hover" />
                        <div className="h-6 w-14 rounded-full bg-surface-hover" />
                    </div>

                    {/* Footer */}
                    <div className="flex items-center gap-4 border-t border-border pt-4">
                        <div className="h-3 w-16 rounded bg-surface-hover" />
                        <div className="h-3 w-12 rounded bg-surface-hover" />
                        <div className="h-3 w-12 rounded bg-surface-hover" />
                    </div>
                </div>
            ))}
        </div>
    );
}