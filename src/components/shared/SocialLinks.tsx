import { FaTiktok } from "react-icons/fa";
import { SITE } from "@/config/site";
import { cn } from "@/utils/cn";

export function SocialLinks({ className }: { className?: string }) {
  return (
    <a
      href={SITE.social.tiktok}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "focus-ring inline-flex min-h-11 items-center gap-2.5 font-semibold underline decoration-current/40 decoration-2 underline-offset-4",
        className
      )}
    >
      <FaTiktok size={17} aria-hidden />
      TikTok @timosolutions
    </a>
  );
}
