import { cn } from "@/src/_utils/tailwind.utils"
import React from "react"

interface IconWraperProps {
    children: React.ReactNode
    className?: string
}

const IConsWraper = ({ children, className }: IconWraperProps) => {
    return (
        <span
            className={cn(
                [
                    "anim-icon w-10 h-10 lg:w-16 lg:h-16 rounded-full border bg-white dark:bg-amber-300",
                    "shadow-md grid place-items-center absolute select-none will-change-transform",
                ],
                className
            )}
        >
            {children}
        </span>
    )
}

export default IConsWraper