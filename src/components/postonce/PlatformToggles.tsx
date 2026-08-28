"use client";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronDown, Users } from "lucide-react";
import { usePostOnceStore } from "@/store/postonce";
import {
    POSTONCE_PLATFORMS,
    getAccountsByPlatform,
    formatFollowers,
    PostOncePlatformId,
} from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { useState } from "react";
import {
    InstagramIcon,
    TikTokIcon,
    YoutubeIcon,
    FacebookIcon,
    ThreadsIcon,
} from "@/components/ui/SocialIcons";

const platformIcons: Record<PostOncePlatformId, React.ElementType> = {
    instagram: InstagramIcon,
    tiktok: TikTokIcon,
    youtube: YoutubeIcon,
    facebook: FacebookIcon,
    threads: ThreadsIcon,
};

export default function PlatformToggles() {
    const {
        enabledPlatforms,
        togglePlatform,
        enableAll,
        disableAll,
        selectedAccounts,
        selectAccount,
    } = usePostOnceStore();

    const allEnabled = enabledPlatforms.size === POSTONCE_PLATFORMS.length;

    return (
        <div className="space-y-3">
            <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-zinc-200">Publish to</p>
                <button
                    onClick={() => (allEnabled ? disableAll() : enableAll())}
                    className="text-xs text-violet-400 hover:text-violet-300 font-medium transition-colors"
                >
                    {allEnabled ? "Deselect All" : "Select All"}
                </button>
            </div>

            <div className="space-y-2">
                {POSTONCE_PLATFORMS.map((platform) => {
                    const isEnabled = enabledPlatforms.has(platform.id);
                    const accounts = getAccountsByPlatform(platform.id);
                    const selectedAccountId = selectedAccounts[platform.id];
                    const Icon = platformIcons[platform.id];

                    return (
                        <PlatformToggleRow
                            key={platform.id}
                            platform={platform}
                            isEnabled={isEnabled}
                            onToggle={() => togglePlatform(platform.id)}
                            accounts={accounts}
                            selectedAccountId={selectedAccountId}
                            onSelectAccount={(id) => selectAccount(platform.id, id)}
                            Icon={Icon}
                        />
                    );
                })}
            </div>

            {enabledPlatforms.size > 0 && (
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-xs text-zinc-500 text-center pt-1"
                >
                    {enabledPlatforms.size} of {POSTONCE_PLATFORMS.length} platforms selected
                </motion.p>
            )}
        </div>
    );
}

interface PlatformToggleRowProps {
    platform: (typeof POSTONCE_PLATFORMS)[number];
    isEnabled: boolean;
    onToggle: () => void;
    accounts: ReturnType<typeof getAccountsByPlatform>;
    selectedAccountId: string | null | undefined;
    onSelectAccount: (id: string) => void;
    Icon: React.ElementType;
}

function PlatformToggleRow({
    platform,
    isEnabled,
    onToggle,
    accounts,
    selectedAccountId,
    onSelectAccount,
    Icon,
}: PlatformToggleRowProps) {
    const [showAccounts, setShowAccounts] = useState(false);
    const selectedAccount = accounts.find((a) => a.id === selectedAccountId);

    return (
        <div
            className={cn(
                "rounded-xl border transition-all overflow-hidden",
                isEnabled
                    ? "bg-zinc-900 border-zinc-700"
                    : "bg-zinc-900/50 border-zinc-800/50"
            )}
            style={isEnabled ? { borderColor: platform.color + "40" } : undefined}
        >
            <div className="flex items-center justify-between p-3">
                <div className="flex items-center gap-3 min-w-0">
                    <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: platform.color + "15" }}
                    >
                        <Icon className="w-4 h-4" style={{ color: platform.color }} />
                    </div>
                    <div className="min-w-0">
                        <p className="text-sm font-semibold text-zinc-200 truncate">{platform.name}</p>
                        <p className="text-[10px] text-zinc-500">
                            {accounts.length} account{accounts.length !== 1 ? "s" : ""} connected
                        </p>
                    </div>
                </div>

                <button
                    onClick={onToggle}
                    className={cn(
                        "relative w-11 h-6 rounded-full transition-all flex-shrink-0",
                        isEnabled ? "bg-violet-500" : "bg-zinc-700"
                    )}
                >
                    <motion.div
                        layout
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        className={cn(
                            "absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md",
                            isEnabled ? "left-[22px]" : "left-0.5"
                        )}
                    />
                </button>
            </div>

            <AnimatePresence>
                {isEnabled && accounts.length > 0 && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="px-3 pb-3 pt-1 border-t border-zinc-800/50">
                            {accounts.length > 1 ? (
                                <>
                                    <button
                                        onClick={() => setShowAccounts(!showAccounts)}
                                        className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-zinc-800/50 transition-all"
                                    >
                                        <div className="flex items-center gap-2 min-w-0">
                                            <div
                                                className={cn(
                                                    "w-7 h-7 rounded-full bg-gradient-to-br flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0",
                                                    selectedAccount?.avatarColor || "from-violet-500 to-indigo-500"
                                                )}
                                            >
                                                {selectedAccount?.avatarInitials || "?"}
                                            </div>
                                            <div className="min-w-0 text-left">
                                                <p className="text-xs font-medium text-zinc-300 truncate">
                                                    {selectedAccount?.displayName || "Select account"}
                                                </p>
                                                <p className="text-[10px] text-zinc-500">
                                                    {selectedAccount ? `${formatFollowers(selectedAccount.followers)} followers` : ""}
                                                </p>
                                            </div>
                                        </div>
                                        <ChevronDown
                                            className={cn(
                                                "w-4 h-4 text-zinc-500 transition-transform flex-shrink-0",
                                                showAccounts && "rotate-180"
                                            )}
                                        />
                                    </button>

                                    <AnimatePresence>
                                        {showAccounts && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="overflow-hidden space-y-1 mt-1"
                                            >
                                                {accounts.map((account) => (
                                                    <button
                                                        key={account.id}
                                                        onClick={() => {
                                                            onSelectAccount(account.id);
                                                            setShowAccounts(false);
                                                        }}
                                                        className={cn(
                                                            "w-full flex items-center gap-2 p-2 rounded-lg transition-all text-left",
                                                            selectedAccountId === account.id
                                                                ? "bg-violet-950/30 border border-violet-800/50"
                                                                : "hover:bg-zinc-800/50 border border-transparent"
                                                        )}
                                                    >
                                                        <div
                                                            className={cn(
                                                                "w-6 h-6 rounded-full bg-gradient-to-br flex items-center justify-center text-white text-[9px] font-bold flex-shrink-0",
                                                                account.avatarColor
                                                            )}
                                                        >
                                                            {account.avatarInitials}
                                                        </div>
                                                        <div className="min-w-0 flex-1">
                                                            <p className="text-xs font-medium text-zinc-300 truncate">
                                                                {account.displayName}
                                                            </p>
                                                            <p className="text-[10px] text-zinc-500 truncate">
                                                                {account.username} · {formatFollowers(account.followers)}
                                                            </p>
                                                        </div>
                                                        {selectedAccountId === account.id && (
                                                            <Check className="w-3.5 h-3.5 text-violet-400 flex-shrink-0" />
                                                        )}
                                                    </button>
                                                ))}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </>
                            ) : (
                                <div className="flex items-center gap-2 p-2">
                                    <div
                                        className={cn(
                                            "w-7 h-7 rounded-full bg-gradient-to-br flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0",
                                            accounts[0]?.avatarColor || "from-violet-500 to-indigo-500"
                                        )}
                                    >
                                        {accounts[0]?.avatarInitials || "?"}
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-xs font-medium text-zinc-300 truncate">
                                            {accounts[0]?.displayName}
                                        </p>
                                        <p className="text-[10px] text-zinc-500">
                                            {accounts[0] ? `${formatFollowers(accounts[0].followers)} followers` : ""}
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {isEnabled && accounts.length === 0 && (
                <div className="px-3 pb-3 pt-1 border-t border-zinc-800/50">
                    <div className="flex items-center gap-2 p-2 text-xs text-amber-400">
                        <Users className="w-3.5 h-3.5" />
                        No accounts connected. Visit Accounts page to connect.
                    </div>
                </div>
            )}
        </div>
    );
}