import { Camera, X, ZapIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

interface QuickSellModalProps {
  open: boolean;
  onClose: () => void;
}

type ModalStep = "upload" | "shimmer" | "done";

const SHIMMER_DURATION_MS = 2200;

const PRE_FILL_PARAMS = {
  title: "Engineering Mathematics Vol 2",
  isbn: "978-0-13-468508-4",
  description:
    "Classic textbook for ENTC — covers advanced calculus, linear algebra, and differential equations used across all 3 years.",
  branch: "ENTC",
  price: "850",
};

export function QuickSellModal({ open, onClose }: QuickSellModalProps) {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState<ModalStep>("upload");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);

  const resetAndClose = useCallback(() => {
    setStep("upload");
    setPreviewUrl(null);
    setIsDragOver(false);
    onClose();
  }, [onClose]);

  const processFile = useCallback(
    (file: File) => {
      const objectUrl = URL.createObjectURL(file);
      setPreviewUrl(objectUrl);
      setStep("shimmer");
      setTimeout(() => {
        setStep("done");
        const params = new URLSearchParams(PRE_FILL_PARAMS);
        // Small delay so "done" flash is visible before navigation
        setTimeout(() => {
          resetAndClose();
          navigate(`/sell?${params.toString()}`);
        }, 400);
      }, SHIMMER_DURATION_MS);
    },
    [navigate, resetAndClose],
  );

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  }

  function handleDrop(e: React.DragEvent<HTMLButtonElement>) {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file?.type.startsWith("image/")) processFile(file);
  }

  function handleDragOver(e: React.DragEvent<HTMLButtonElement>) {
    e.preventDefault();
    setIsDragOver(true);
  }

  function handleDragLeave() {
    setIsDragOver(false);
  }

  // Shimmer progress bar — animate from 0→100% over SHIMMER_DURATION_MS
  const shimmerProgress = step === "shimmer" ? 100 : step === "done" ? 100 : 0;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-background/80 backdrop-blur-sm"
          onClick={step === "upload" ? resetAndClose : undefined}
          data-ocid="quicksell.dialog"
        >
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.97 }}
            transition={{ duration: 0.25, type: "spring", damping: 22 }}
            className="bg-card border border-border rounded-t-3xl sm:rounded-2xl w-full sm:max-w-sm shadow-elevated overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 pt-5 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-accent flex items-center justify-center">
                  <Camera size={16} className="text-accent-foreground" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-foreground leading-tight">
                    Quick Sell
                  </h2>
                  <p className="text-[11px] text-muted-foreground">
                    AI-powered listing
                  </p>
                </div>
              </div>
              {step === "upload" && (
                <button
                  type="button"
                  data-ocid="quicksell.close_button"
                  onClick={resetAndClose}
                  className="text-muted-foreground hover:text-foreground transition-colors p-1.5 rounded-lg hover:bg-muted"
                  aria-label="Close Quick Sell"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Body */}
            <div className="px-5 pb-6">
              {/* Step: Upload */}
              {step === "upload" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.2 }}
                >
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    Snap or upload your item — our AI will auto-fill the listing
                    in seconds.
                  </p>
                  {/* Drag-drop / upload zone */}
                  <button
                    type="button"
                    data-ocid="quicksell.dropzone"
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onClick={() => fileInputRef.current?.click()}
                    className={`flex flex-col items-center justify-center gap-3 border-2 border-dashed rounded-2xl p-8 cursor-pointer transition-smooth w-full ${
                      isDragOver
                        ? "border-accent bg-accent/10 scale-[1.01]"
                        : "border-accent/40 hover:border-accent hover:bg-accent/5"
                    }`}
                  >
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-smooth ${
                        isDragOver ? "bg-accent" : "bg-accent/15"
                      }`}
                    >
                      <Camera
                        size={28}
                        className={`transition-colors ${
                          isDragOver ? "text-accent-foreground" : "text-accent"
                        }`}
                      />
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-semibold text-foreground">
                        Snap or upload your item
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Drag &amp; drop or click — JPG, PNG, WEBP
                      </p>
                    </div>
                    <input
                      ref={fileInputRef}
                      id="quick-sell-file-input"
                      type="file"
                      accept="image/*"
                      capture="environment"
                      className="hidden"
                      data-ocid="quicksell.upload_button"
                      onChange={handleFileChange}
                    />
                  </button>

                  {/* Camera shortcut hint */}
                  <p className="text-center text-[11px] text-muted-foreground mt-3">
                    On mobile? Camera will open automatically.
                  </p>
                </motion.div>
              )}

              {/* Step: Shimmer analysis */}
              {(step === "shimmer" || step === "done") && previewUrl && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col items-center gap-4"
                >
                  {/* Photo preview with shimmer overlay */}
                  <div className="relative w-full max-w-[240px] aspect-square rounded-2xl overflow-hidden border border-border">
                    <img
                      src={previewUrl}
                      alt="Selected item"
                      className="w-full h-full object-cover"
                    />
                    {/* Shimmer overlay */}
                    {step === "shimmer" && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/60 backdrop-blur-[2px]">
                        {/* Scanning beam */}
                        <motion.div
                          className="absolute left-0 right-0 h-1 bg-accent/80"
                          initial={{ top: "0%" }}
                          animate={{ top: "100%" }}
                          transition={{
                            duration: SHIMMER_DURATION_MS / 1000,
                            ease: "linear",
                          }}
                        />
                        <div className="flex flex-col items-center gap-2 z-10">
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{
                              duration: 1.2,
                              repeat: Number.POSITIVE_INFINITY,
                              ease: "linear",
                            }}
                          >
                            <ZapIcon size={24} className="text-accent" />
                          </motion.div>
                          <span className="text-xs font-semibold text-foreground">
                            Analyzing...
                          </span>
                        </div>
                        {/* Corner scanlines */}
                        <div className="absolute top-2 left-2 w-5 h-5 border-t-2 border-l-2 border-accent rounded-tl" />
                        <div className="absolute top-2 right-2 w-5 h-5 border-t-2 border-r-2 border-accent rounded-tr" />
                        <div className="absolute bottom-2 left-2 w-5 h-5 border-b-2 border-l-2 border-accent rounded-bl" />
                        <div className="absolute bottom-2 right-2 w-5 h-5 border-b-2 border-r-2 border-accent rounded-br" />
                      </div>
                    )}
                    {/* Done check */}
                    {step === "done" && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.6 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: "spring", damping: 12 }}
                        className="absolute inset-0 flex items-center justify-center bg-background/60"
                      >
                        <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center shadow-elevated">
                          <span className="text-accent-foreground text-2xl leading-none">
                            ✓
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </div>

                  {/* Progress bar */}
                  <div className="w-full">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-medium text-foreground">
                        {step === "done"
                          ? "✨ Details extracted!"
                          : "AI is reading your photo..."}
                      </span>
                      <span className="text-xs text-accent font-mono">
                        {step === "done" ? "100%" : "..."}
                      </span>
                    </div>
                    <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-accent rounded-full"
                        initial={{ width: "0%" }}
                        animate={{ width: `${shimmerProgress}%` }}
                        transition={{
                          duration: SHIMMER_DURATION_MS / 1000,
                          ease: "easeInOut",
                        }}
                      />
                    </div>
                  </div>

                  <p className="text-xs text-muted-foreground text-center">
                    {step === "done"
                      ? "Redirecting to your pre-filled form..."
                      : "Extracting title, ISBN, branch & price"}
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
