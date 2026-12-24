import type { ComponentProps } from "react";
import { Button } from "../BlogPost/ui/button";
import { cn } from "../BlogPost/lib/utils";

// The main action on a page
export const SolidButton = ({ className, ...props }: ComponentProps<typeof Button>) => (
  <Button {...props} className={cn("h-auto cursor-pointer bg-text-primary px-5 py-3 text-background hover:bg-text-secondary", className)} />
);
