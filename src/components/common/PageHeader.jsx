export default function PageHeader({
    title,
    description,
    children,
}) {
    return (
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    {title}
                </h1>
                <p className="mt-2 text-sm text-text-secondary">
                    {description}
                </p>
            </div>

            {children && <div>{children}</div>}
        </div>
    );
}