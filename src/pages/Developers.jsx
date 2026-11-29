import { useEffect, useState } from "react";
import { Search } from "lucide-react";

import PageHeader from "../components/common/PageHeader";
import DeveloperCard from "../components/common/DeveloperCard";
import { developers } from "../data/mockData";
import { getPopularDevelopers } from "../api/services/getPopularDevelopers";
// import { getPopularDevelopers } from "../api/services/getPopularDevelopers";

export default function Developers() {
    const [search, setSearch] = useState("");
    const [filteredDevelopers, setFilteredDevelopers] = useState([])

    
    useEffect(() => {
        const f = async () => {
            
            const devs = await getPopularDevelopers()
            const d = devs.filter((dev) =>
                    `${dev?.name} ${dev?.username} ${dev.skills.join(" ")}`
                        .toLowerCase()
                        .includes(search.toLowerCase())
            )
            setFilteredDevelopers(d)
        }
        f()
    }, [])
    

    return (
        <div>
            <PageHeader
                title="Developers"
                description="Discover talented developers and open-source contributors."
            />

            <div className="mb-6 flex items-center gap-3 rounded-xl border border-border bg-surface px-4">
                <Search size={19} className="text-text-secondary" />
                <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search developers or skills..."
                    className="h-12 w-full bg-transparent text-sm outline-none"
                />
            </div>

            <div className="mb-5 flex items-center justify-between">
                <h2 className="font-semibold">Recommended developers</h2>
                <span className="text-sm text-text-secondary">
                    {filteredDevelopers.length} developers
                </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {filteredDevelopers.map((developer) => (
                    <DeveloperCard key={developer.id} developer={developer} />
                ))}
            </div>

            {filteredDevelopers.length === 0 && (
                <p className="py-16 text-center text-text-secondary">
                    No developers found.
                </p>
            )}
        </div>
    );
}