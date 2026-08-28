import { forwardRef, InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const Input = forwardRef<
  HTMLInputElement,
  InputHTMLAttributes<HTMLInputElement>
>(({ className, type, ...props }, ref) => (
  <input
    type={type}
    className={cn(
      "flex h-10 w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800/50 px-3 py-2 text-sm placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 dark:focus:border-violet-400 transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50",
      className
    )}
    ref={ref}
    {...props}
  />
));
Input.displayName = "Input";

const InputError = forwardRef<
  HTMLInputElement,
  InputHTMLAttributes<HTMLInputElement> & { error?: string }
>(({ className, error, ...props }, ref) => (
  <div className="w-full">
    <input
      className={cn(
        "flex h-10 w-full rounded-xl border px-3 py-2 text-sm placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50",
        error
          ? "border-red-300 dark:border-red-700 focus:ring-red-500/50 focus:border-red-500 bg-red-50/50 dark:bg-red-950/20"
          : "border-zinc-200 dark:border-zinc-700 focus:ring-violet-500/50 focus:border-violet-500 dark:focus:border-violet-400 bg-white dark:bg-zinc-800/50",
        className
      )}
      ref={ref}
      {...props}
    />
    {error && (
      <p className="mt-1.5 text-xs text-red-500 dark:text-red-400">{error}</p>
    )}
  </div>
));
InputError.displayName = "InputError";

export { Input, InputError };
