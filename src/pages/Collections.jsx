import {
    Code2,
    Brain,
    Server,
    Globe,
    ArrowUpRight,
    FolderOpen,
} from "lucide-react";

import PageHeader from "../components/common/PageHeader";
import { collections } from "../data/mockData";

const icons = {
    Code: Code2,
    Brain,
    Server,
    Globe,
};

export default function Collections() {
    return (
        <div>
            <PageHeader
                title="Collections"
                description="Curated collections of useful developer resources."
            />

            <div className="mb-7 grid gap-4 sm:grid-cols-3">
                {[
                    { label: "Collections", value: "04" },
                    { label: "Total repositories", value: "122" },
                    { label: "Categories", value: "03" },
                ].map((item) => (
                    <div
                        key={item.label}
                        className="rounded-xl border border-border bg-surface p-5"
                    >
                        <p className="text-sm text-text-secondary">{item.label}</p>
                        <h2 className="mt-2 text-2xl font-bold">{item.value}</h2>
                    </div>
                ))}
            </div>

            <div className="mb-5 flex items-center justify-between">
                <h2 className="text-lg font-bold">Featured collections</h2>

                <button className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm hover:bg-surface">
                    <FolderOpen size={16} />
                    My collections
                </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                {collections.map((collection) => {
                    const Icon = icons[collection.icon] || FolderOpen;

                    return (
                        <article
                            key={collection.id}
                            className="group rounded-xl border border-border bg-surface p-6 transition hover:border-accent"
                        >
                            <div className="mb-5 flex items-center justify-between">
                                <div className="rounded-xl bg-accent/10 p-3 text-accent">
                                    <Icon size={24} />
                                </div>

                                <ArrowUpRight
                                    size={20}
                                    className="text-text-secondary transition group-hover:text-accent"
                                />
                            </div>

                            <span className="text-xs text-accent">
                                {collection.category}
                            </span>

                            <h3 className="mt-2 text-lg font-bold">
                                {collection.title}
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-text-secondary">
                                {collection.description}
                            </p>

                            <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                                <span className="text-xs text-text-secondary">
                                    {collection.count} repositories
                                </span>

                                <button className="text-sm font-medium text-accent hover:underline">
                                    Explore collection
                                </button>
                            </div>
                        </article>
                    );
                })}
            </div>
        </div>
    );
}