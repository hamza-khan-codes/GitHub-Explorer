import { Link } from "react-router-dom";
import { MapPin, Users, BookOpen } from "lucide-react";

export default function DeveloperCard({ developer }) {
    return (
        <article className="rounded-xl border border-border bg-surface p-5 transition hover:border-text-secondary/50">
            <div className="flex items-center gap-3">
                <img
                    src={developer.avatar}
                    alt={developer.name}
                    className="h-14 w-14 rounded-full border border-border"
                />

                <div className="min-w-0">
                    <h3 className="truncate font-semibold">
                        {developer.name}
                    </h3>
                    <p className="text-sm text-accent">
                        @{developer.username}
                    </p>
                </div>
            </div>

            <p className="my-4 min-h-10 text-sm leading-6 text-text-secondary">
                {developer.bio}
            </p>

            <div className="mb-4 flex items-center gap-2 text-xs text-text-secondary">
                <MapPin size={14} />
                {developer.location}
            </div>

            <div className="flex gap-4 border-t border-border pt-4 text-xs text-text-secondary">
                <span className="flex items-center gap-1">
                    <Users size={14} />
                    {developer.followers.toLocaleString()}
                </span>

                <span className="flex items-center gap-1">
                    <BookOpen size={14} />
                    {developer.repositories} repos
                </span>
            </div>

            <Link
                to={`/users/${developer.username}`}
                className="mt-4 block rounded-lg border border-border py-2 text-center text-sm font-medium hover:bg-surface-hover"
            >
                View Profile
            </Link>
        </article>
    );
}