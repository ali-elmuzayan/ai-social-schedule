"use client"; 
import {LeafIcon} from "lucide-react"; 
import { cn } from "@/lib/utils"; 


interface LogoProps {
    name?: string; 
    className?: string; 
    hideName?: boolean;
}

const Logo = ({ name = "Project", className, hideName = false }: LogoProps) => {
    return (
        <div className={cn("flex items-center gap-2", className)}>
            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <LeafIcon className="size-4" />
            </div>
            {!hideName && <span className="text-lg font-bold tracking-tight">{name}</span>}
            </div>
    )
}

export default Logo