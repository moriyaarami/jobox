import * as React from "react"
import * as ProgressPrimitive from "@radix-ui/react-progress"

import { cn } from "@/lib/utils"

function Progress({
  className,
  value,
  ...props
}) {
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      className={cn(
        "bg-primary/20 relative h-2 w-full overflow-hidden rounded-full",
        className
      )}
      {...props}>
      {/* Anchored to the inline-start edge (right in this RTL app) so the
          bar fills right-to-left instead of from the left. */}
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className="bg-primary absolute inset-y-0 start-0 h-full transition-all"
        style={{ width: `${Math.min(100, Math.max(0, value || 0))}%` }} />
    </ProgressPrimitive.Root>
  );
}

export { Progress }
