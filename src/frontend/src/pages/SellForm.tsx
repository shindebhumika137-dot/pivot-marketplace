import { ArrowLeft, Camera } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ConditionBadge } from "../components/ConditionBadge";
import { useListings } from "../context/ListingsContext";
import { quickSellMockData } from "../data/mockListings";
import type { BranchTag, ConditionBadge as ConditionBadgeType } from "../types";

const branches: BranchTag[] = ["ENTC", "AI&ML", "CSE", "IT"];
const conditions: ConditionBadgeType[] = [
  "Sparkling",
  "Well-Loved",
  "Battle-Scarred",
];

interface FormData {
  title: string;
  description: string;
  price: string;
  branch_tag: BranchTag;
  condition_badge: ConditionBadgeType;
  isbn: string;
  image_url: string;
}

export function SellForm() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { addListing } = useListings();

  // Support both individual params (from QuickSellModal) and legacy ?prefill=true
  const paramTitle = searchParams.get("title") ?? "";
  const paramIsbn = searchParams.get("isbn") ?? "";
  const paramDescription = searchParams.get("description") ?? "";
  const paramBranch = searchParams.get("branch") as BranchTag | null;
  const paramPrice = searchParams.get("price") ?? "";
  const legacyPrefill = searchParams.get("prefill") === "true";

  // Determine if we came from QuickSell flow
  const isPrefilled =
    legacyPrefill || !!(paramTitle || paramIsbn || paramDescription);

  // Resolve initial values: URL params win, fall back to quickSellMockData for legacy mode
  const initialTitle =
    paramTitle || (legacyPrefill ? quickSellMockData.title : "");
  const initialIsbn =
    paramIsbn || (legacyPrefill ? quickSellMockData.isbn : "");
  const initialDescription =
    paramDescription || (legacyPrefill ? quickSellMockData.description : "");
  const initialBranch: BranchTag =
    (paramBranch && branches.includes(paramBranch) ? paramBranch : null) ??
    (legacyPrefill ? quickSellMockData.branch_tag : "CSE");
  const initialPrice =
    paramPrice || (legacyPrefill ? String(quickSellMockData.price) : "");

  const [form, setForm] = useState<FormData>({
    title: initialTitle,
    description: initialDescription,
    price: initialPrice,
    branch_tag: initialBranch,
    condition_badge: legacyPrefill
      ? quickSellMockData.condition_badge
      : "Sparkling",
    isbn: initialIsbn,
    image_url: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>(
    {},
  );

  // Animate pre-fill shimmer on mount
  const [highlighted, setHighlighted] = useState(isPrefilled);
  useEffect(() => {
    if (isPrefilled) {
      const t = setTimeout(() => setHighlighted(false), 1800);
      return () => clearTimeout(t);
    }
  }, [isPrefilled]);

  function validate() {
    const e: Partial<Record<keyof FormData, string>> = {};
    if (!form.title.trim()) e.title = "Title is required";
    if (!form.description.trim()) e.description = "Description is required";
    if (
      !form.price ||
      Number.isNaN(Number(form.price)) ||
      Number(form.price) <= 0
    )
      e.price = "Enter a valid price";
    return e;
  }

  function handleChange(key: keyof FormData, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    addListing({
      title: form.title.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      branch_tag: form.branch_tag,
      condition_badge: form.condition_badge,
      isbn: form.isbn,
      image_url: form.image_url,
    });
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        className="max-w-lg mx-auto px-4 py-16 flex flex-col items-center text-center gap-5"
        data-ocid="sell.success_state"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, type: "spring" }}
          className="w-16 h-16 rounded-2xl bg-accent/20 flex items-center justify-center"
        >
          <Camera size={28} className="text-accent" />
        </motion.div>
        <h2 className="text-xl font-bold text-foreground">
          Listing Published! 🎉
        </h2>
        <p className="text-sm text-muted-foreground max-w-xs">
          Your item <strong>{form.title}</strong> is now live on Pivot. Students
          in your branch will see it soon.
        </p>
        <button
          type="button"
          data-ocid="sell.back_to_dashboard_button"
          onClick={() => navigate("/")}
          className="px-5 py-2.5 rounded-xl bg-accent text-accent-foreground text-sm font-semibold hover:opacity-90 transition-smooth"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 md:px-6 py-5" data-ocid="sell.page">
      <button
        type="button"
        data-ocid="sell.back_button"
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-5"
      >
        <ArrowLeft size={16} /> Back
      </button>

      <div className="mb-6">
        <h1 className="text-xl font-bold text-foreground">
          {isPrefilled ? "✨ AI-Filled Listing" : "Create Listing"}
        </h1>
        {isPrefilled && (
          <p className="text-sm text-accent mt-1">
            Fields pre-filled by AI — review before publishing.
          </p>
        )}
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
        {/* Title */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="sell-title"
            className="text-sm font-medium text-foreground"
          >
            Title
          </label>
          <input
            id="sell-title"
            type="text"
            data-ocid="sell.title.input"
            value={form.title}
            onChange={(e) => handleChange("title", e.target.value)}
            placeholder="e.g. Introduction to Algorithms Textbook"
            className={`w-full px-4 py-2.5 rounded-xl bg-card border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 transition-smooth ${
              highlighted ? "border-accent/60 bg-accent/5" : "border-border"
            } ${errors.title ? "border-destructive" : ""}`}
          />
          {errors.title && (
            <p
              className="text-xs text-destructive"
              data-ocid="sell.title.field_error"
            >
              {errors.title}
            </p>
          )}
        </div>

        {/* ISBN (optional, AI prefill) */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="sell-isbn"
            className="text-sm font-medium text-foreground"
          >
            ISBN{" "}
            <span className="text-muted-foreground font-normal">
              (optional)
            </span>
          </label>
          <input
            id="sell-isbn"
            type="text"
            data-ocid="sell.isbn.input"
            value={form.isbn}
            onChange={(e) => handleChange("isbn", e.target.value)}
            placeholder="978-0-..."
            className={`w-full px-4 py-2.5 rounded-xl bg-card border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 transition-smooth ${
              highlighted ? "border-accent/60 bg-accent/5" : "border-border"
            }`}
          />
        </div>

        {/* Description */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="sell-desc"
            className="text-sm font-medium text-foreground"
          >
            Description
          </label>
          <textarea
            id="sell-desc"
            data-ocid="sell.description.textarea"
            value={form.description}
            onChange={(e) => handleChange("description", e.target.value)}
            placeholder="Describe the condition, edition, what's included..."
            rows={4}
            className={`w-full px-4 py-2.5 rounded-xl bg-card border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 transition-smooth resize-none ${
              highlighted ? "border-accent/60 bg-accent/5" : "border-border"
            } ${errors.description ? "border-destructive" : ""}`}
          />
          {errors.description && (
            <p
              className="text-xs text-destructive"
              data-ocid="sell.description.field_error"
            >
              {errors.description}
            </p>
          )}
        </div>

        {/* Price */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="sell-price"
            className="text-sm font-medium text-foreground"
          >
            Price ($)
          </label>
          <input
            id="sell-price"
            type="number"
            min={0}
            data-ocid="sell.price.input"
            value={form.price}
            onChange={(e) => handleChange("price", e.target.value)}
            placeholder="0.00"
            className={`w-full px-4 py-2.5 rounded-xl bg-card border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 transition-smooth ${
              errors.price ? "border-destructive" : "border-border"
            }`}
          />
          {errors.price && (
            <p
              className="text-xs text-destructive"
              data-ocid="sell.price.field_error"
            >
              {errors.price}
            </p>
          )}
        </div>

        {/* Branch + Condition row */}
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="sell-branch"
              className="text-sm font-medium text-foreground"
            >
              Branch
            </label>
            <select
              id="sell-branch"
              data-ocid="sell.branch.select"
              value={form.branch_tag}
              onChange={(e) => handleChange("branch_tag", e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-card border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 transition-smooth"
            >
              {branches.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <legend className="text-sm font-medium text-foreground">
              Condition
            </legend>
            <div className="flex flex-col gap-2">
              {conditions.map((c) => (
                <label
                  key={c}
                  data-ocid={`sell.condition.${c.toLowerCase().replace("-", "_").replace(" ", "_")}.radio`}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <input
                    type="radio"
                    name="condition"
                    value={c}
                    checked={form.condition_badge === c}
                    onChange={() => handleChange("condition_badge", c)}
                    className="sr-only"
                  />
                  <span
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-smooth ${
                      form.condition_badge === c
                        ? "border-accent bg-accent"
                        : "border-border"
                    }`}
                  >
                    {form.condition_badge === c && (
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-foreground" />
                    )}
                  </span>
                  <ConditionBadge condition={c} size="sm" />
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Submit / Cancel */}
        <div className="flex gap-3 mt-2">
          <button
            type="button"
            data-ocid="sell.cancel_button"
            onClick={() => navigate("/")}
            className="flex-1 py-3 rounded-xl border border-border text-sm font-semibold text-muted-foreground hover:bg-muted hover:text-foreground transition-smooth"
          >
            Cancel
          </button>
          <button
            type="submit"
            data-ocid="sell.submit_button"
            className="flex-1 py-3 rounded-xl bg-accent text-accent-foreground font-semibold text-sm hover:opacity-90 active:scale-[0.98] transition-smooth"
          >
            Publish Listing
          </button>
        </div>
      </form>
    </div>
  );
}
