import {
  BadgeCheck,
  Edit2,
  Save,
  ShoppingBag,
  Star,
  TrendingUp,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { ImageWithFallback } from "../components/ImageWithFallback";
import { currentUser, useListings } from "../context/ListingsContext";
import type { BranchTag } from "../types";

const BRANCHES: BranchTag[] = ["ENTC", "AI&ML", "CSE", "IT"];

export function Account() {
  const { listings } = useListings();
  const myListings = listings.filter((l) => l.sellerId === currentUser.id);

  const [editing, setEditing] = useState(false);
  const [displayName, setDisplayName] = useState(currentUser.name);
  const [branch, setBranch] = useState<BranchTag>(currentUser.branch);
  const [draft, setDraft] = useState({
    name: currentUser.name,
    branch: currentUser.branch as BranchTag,
  });

  function startEdit() {
    setDraft({ name: displayName, branch });
    setEditing(true);
  }

  function saveEdit() {
    setDisplayName(draft.name);
    setBranch(draft.branch);
    setEditing(false);
  }

  const stats = [
    {
      label: "Active Listings",
      value: myListings.length,
      icon: ShoppingBag,
      suffix: "",
    },
    { label: "Avg. Rating", value: "4.8", icon: Star, suffix: "" },
    { label: "Completed Sales", value: 12, icon: TrendingUp, suffix: "" },
  ];

  return (
    <div
      className="max-w-2xl mx-auto px-4 md:px-6 py-6"
      data-ocid="account.page"
    >
      {/* Profile card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="bg-card border border-border rounded-2xl p-5 mb-5 shadow-subtle"
      >
        <div className="flex items-start gap-4">
          <div className="relative shrink-0">
            <ImageWithFallback
              src={currentUser.avatar}
              alt={displayName}
              className="w-16 h-16 rounded-2xl object-cover ring-2 ring-accent/30"
            />
            {currentUser.isVerified && (
              <span
                className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-accent flex items-center justify-center shadow-subtle"
                aria-label="Verified student"
              >
                <BadgeCheck size={12} className="text-accent-foreground" />
              </span>
            )}
          </div>

          <div className="flex-1 min-w-0">
            {editing ? (
              <div className="flex flex-col gap-2">
                <input
                  type="text"
                  data-ocid="account.name.input"
                  value={draft.name}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, name: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded-xl bg-background border border-border text-sm font-semibold text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 transition-smooth"
                  placeholder="Display name"
                />
                <select
                  data-ocid="account.branch.select"
                  value={draft.branch}
                  onChange={(e) =>
                    setDraft((d) => ({
                      ...d,
                      branch: e.target.value as BranchTag,
                    }))
                  }
                  className="w-full px-3 py-2 rounded-xl bg-background border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 transition-smooth"
                >
                  {BRANCHES.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <div>
                <h2 className="text-lg font-bold text-foreground leading-tight">
                  {displayName}
                </h2>
                <p className="text-sm text-accent font-medium mt-0.5">
                  {branch}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Member since January 2026
                </p>
              </div>
            )}
          </div>

          {editing ? (
            <button
              type="button"
              data-ocid="account.save_button"
              onClick={saveEdit}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-accent text-accent-foreground text-xs font-semibold hover:opacity-90 transition-smooth shrink-0"
            >
              <Save size={13} /> Save
            </button>
          ) : (
            <button
              type="button"
              data-ocid="account.edit_button"
              onClick={startEdit}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-border text-muted-foreground hover:bg-muted hover:text-foreground text-xs font-medium transition-smooth shrink-0"
            >
              <Edit2 size={13} /> Edit
            </button>
          )}
        </div>
      </motion.div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              data-ocid={`account.stats.${stat.label.toLowerCase().replace(/ /g, "_")}.card`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.08 }}
              className="bg-card border border-border rounded-2xl p-4 flex flex-col items-center gap-1.5 shadow-subtle"
            >
              <div className="w-8 h-8 rounded-xl bg-accent/10 flex items-center justify-center">
                <Icon size={15} className="text-accent" />
              </div>
              <p className="text-xl font-bold text-foreground leading-none">
                {stat.value}
              </p>
              <p className="text-[11px] text-muted-foreground text-center leading-tight">
                {stat.label}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Verified badge section */}
      {currentUser.isVerified && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.25 }}
          className="bg-accent/10 border border-accent/30 rounded-2xl px-5 py-4 flex items-center gap-3"
          data-ocid="account.verified_banner"
        >
          <BadgeCheck size={22} className="text-accent shrink-0" />
          <div>
            <p className="text-sm font-semibold text-foreground">
              Verified Student
            </p>
            <p className="text-xs text-muted-foreground">
              Your campus email is confirmed. Buyers trust verified sellers.
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
}
