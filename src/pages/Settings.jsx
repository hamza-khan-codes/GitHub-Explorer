import { useState } from "react";
import {
    User,
    Bell,
    Shield,
    Palette,
    Save,
} from "lucide-react";

import PageHeader from "../components/common/PageHeader";

export default function Settings() {
    const [profile, setProfile] = useState({
        name: "Alex Morgan",
        username: "alexmorgan",
        email: "alex@example.com",
        bio: "Frontend developer interested in open source.",
    });

    const [preferences, setPreferences] = useState({
        notifications: true,
        weeklyUpdates: false,
        publicProfile: true,
        darkMode: true,
    });

    const [saved, setSaved] = useState(false);

    const updateProfile = (e) => {
        setProfile({
            ...profile,
            [e.target.name]: e.target.value,
        });

        setSaved(false);
    };

    const togglePreference = (key) => {
        setPreferences((prev) => ({
            ...prev,
            [key]: !prev[key],
        }));

        setSaved(false);
    };

    const sections = [
        {
            title: "Profile information",
            description: "Manage your public developer information.",
            icon: User,
            content: (
                <div className="grid gap-4 sm:grid-cols-2">
                    {[
                        { label: "Full name", name: "name" },
                        { label: "Username", name: "username" },
                        { label: "Email", name: "email" },
                    ].map((field) => (
                        <label key={field.name} className="block">
                            <span className="mb-2 block text-sm font-medium">
                                {field.label}
                            </span>

                            <input
                                name={field.name}
                                value={profile[field.name]}
                                onChange={updateProfile}
                                className="h-11 w-full rounded-lg border border-border bg-app px-3 text-sm outline-none focus:border-accent"
                            />
                        </label>
                    ))}

                    <label className="block sm:col-span-2">
                        <span className="mb-2 block text-sm font-medium">Bio</span>

                        <textarea
                            name="bio"
                            value={profile.bio}
                            onChange={updateProfile}
                            rows={3}
                            className="w-full resize-none rounded-lg border border-border bg-app p-3 text-sm outline-none focus:border-accent"
                        />
                    </label>
                </div>
            ),
        },
        {
            title: "Notifications",
            description: "Choose which notifications you receive.",
            icon: Bell,
            content: (
                <div className="space-y-5">
                    {[
                        ["notifications", "Push notifications", "Receive activity notifications."],
                        ["weeklyUpdates", "Weekly updates", "Receive a weekly developer digest."],
                    ].map(([key, label, description]) => (
                        <SettingToggle
                            key={key}
                            label={label}
                            description={description}
                            checked={preferences[key]}
                            onChange={() => togglePreference(key)}
                        />
                    ))}
                </div>
            ),
        },
        {
            title: "Privacy",
            description: "Control your profile visibility.",
            icon: Shield,
            content: (
                <SettingToggle
                    label="Public profile"
                    description="Allow other developers to view your profile."
                    checked={preferences.publicProfile}
                    onChange={() => togglePreference("publicProfile")}
                />
            ),
        },
        {
            title: "Appearance",
            description: "Customize your application experience.",
            icon: Palette,
            content: (
                <SettingToggle
                    label="Dark mode"
                    description="Use the dark interface."
                    checked={preferences.darkMode}
                    onChange={() => togglePreference("darkMode")}
                />
            ),
        },
    ];

    return (
        <div>
            <PageHeader
                title="Settings"
                description="Manage your account and application preferences."
            />

            <div className="max-w-4xl space-y-5">
                {sections.map((section) => {
                    const Icon = section.icon;

                    return (
                        <section
                            key={section.title}
                            className="rounded-xl border border-border bg-surface p-5 sm:p-6"
                        >
                            <div className="mb-6 flex items-center gap-3">
                                <div className="rounded-lg bg-surface-hover p-2.5">
                                    <Icon size={20} className="text-accent" />
                                </div>

                                <div>
                                    <h2 className="font-semibold">{section.title}</h2>
                                    <p className="mt-1 text-xs text-text-secondary">
                                        {section.description}
                                    </p>
                                </div>
                            </div>

                            {section.content}
                        </section>
                    );
                })}

                <div className="flex items-center justify-between gap-3">
                    <p className="text-xs text-text-secondary">
                        {saved ? "Demo settings saved in current page state." : "Changes are currently local only."}
                    </p>

                    <button
                        onClick={() => setSaved(true)}
                        className="flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-hover"
                    >
                        <Save size={16} />
                        Save changes
                    </button>
                </div>
            </div>
        </div>
    );
}

function SettingToggle({ label, description, checked, onChange }) {
    return (
        <div className="flex items-center justify-between gap-4">
            <div>
                <h3 className="text-sm font-medium">{label}</h3>
                <p className="mt-1 text-xs text-text-secondary">{description}</p>
            </div>

            <button
                type="button"
                role="switch"
                aria-checked={checked}
                onClick={onChange}
                className={`relative h-6 w-11 shrink-0 rounded-full transition ${checked ? "bg-primary" : "bg-surface-hover"
                    }`}
            >
                <span
                    className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${checked ? "left-6" : "left-1"
                        }`}
                />
            </button>
        </div>
    );
}