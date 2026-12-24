import { useState } from "react";
import { HomeIcon } from "lucide-react";
import type { IconType } from "react-icons";
import { FaBookmark, FaRegBookmark, FaRegComment } from "react-icons/fa";
import { FaCheck } from "react-icons/fa6";
import { IoShareSocialOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import type { Article } from "../../lib/devto";
import { cardOf, isSaved, readLibrary, toggleSaved } from "../../lib/library";
import { cn } from "./lib/utils.ts";
import { buttonVariants } from "./ui/button";
import { Dock, DockIcon } from "./ui/dock";
import { Separator } from "./ui/separator";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";

interface DockButtonProps {
  name: string;
  icon: IconType | typeof HomeIcon;
  onClick: () => void;
  isOn?: boolean;
}

const DockButton = ({ name, icon: Icon, onClick, isOn }: DockButtonProps) => (
  <Tooltip>
    <TooltipTrigger asChild>
      <button
        type="button"
        aria-label={name}
        aria-pressed={isOn}
        onClick={onClick}
        className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "size-12 rounded-full hover:bg-[#0f0f0fc4] hover:text-current cursor-pointer")}
      >
        <Icon className="size-4" />
      </button>
    </TooltipTrigger>
    <TooltipContent>
      <p>{name}</p>
    </TooltipContent>
  </Tooltip>
);

interface DockElementProps {
  article: Article | null; // null while it loads
  commentRef: React.RefObject<HTMLDivElement | null>;
}

export default function DockElement({ article, commentRef }: DockElementProps) {
  const navigate = useNavigate();
  const [saved, setSaved] = useState(() => article !== null && isSaved(readLibrary(localStorage), article.id));
  const [shared, setShared] = useState(false);
  const [problem, setProblem] = useState("");

  const toggle = () => {
    if (!article) return;
    try {
      setSaved(isSaved(toggleSaved(localStorage, cardOf(article)), article.id));
      setProblem("");
    } catch {
      setProblem("This browser could not save the article.");
    }
  };

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShared(true);
      setTimeout(() => setShared(false), 2000);
    } catch {
      setProblem("The link could not be copied. Copy it from the address bar.");
    }
  };

  const openComments = () => commentRef.current?.scrollIntoView({ behavior: "smooth" });

  return (
    <TooltipProvider>
      <div>
        <p role="status" className={problem ? "mb-2 rounded-lg bg-[#19191A] px-4 py-2 text-center text-sm text-white" : "sr-only"}>
          {problem || (shared ? "Link copied" : "")}
        </p>
        <Dock className="rounded-full bg-[#19191A] px-4 py-2 shadow-lg border border-[#222222]" direction="middle">
          <DockIcon className="text-white">
            <DockButton name="Home" icon={HomeIcon} onClick={() => navigate("/")} />
          </DockIcon>
          <Separator orientation="vertical" className="h-full bg-[#272727]" />
          <DockIcon className="text-white">
            <DockButton name={saved ? "Remove from saved" : "Save for later"} icon={saved ? FaBookmark : FaRegBookmark} onClick={toggle} isOn={saved} />
          </DockIcon>
          <DockIcon className="text-white">
            <DockButton name="Comments" icon={FaRegComment} onClick={openComments} />
          </DockIcon>
          <DockIcon className="text-white">
            <DockButton name="Copy link" icon={shared ? FaCheck : IoShareSocialOutline} onClick={share} />
          </DockIcon>
        </Dock>
      </div>
    </TooltipProvider>
  );
}
