import type React from "react"
import { cn } from "@/lib/utils"

interface DashboardShellProps extends React.HTMLAttributes<HTMLDivElement> {
  header?: React.ReactNode
}

export function DashboardShell({ children, header, className, ...props }: DashboardShellProps) {
  return (
    <div className="flex min-h-screen flex-col">

      {/* Header stays full-width without padding */}
      {header && (
        <div className="w-full">
          {header}
        </div>
      )}

      {/* Main content */}
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8">
        <div
          className={cn("w-full flex-1 space-y-4", className)}
          {...props}
        >
          {children}
        </div>
      </main>
    </div>
  )
}
