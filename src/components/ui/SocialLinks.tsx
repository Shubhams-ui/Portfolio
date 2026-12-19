import { Mail } from "lucide-react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { GitHubIcon, LinkedInIcon } from "./icons";

const links = [
  {
    label: "GitHub profile",
    href: site.github,
    Icon: GitHubIcon,
  },
  {
    label: "LinkedIn profile",
    href: site.linkedin,
    Icon: LinkedInIcon,
  },
  {
    label: `Email ${site.name}`,
    href: `mailto:${site.email}`,
    Icon: Mail,
  },
] as const;

export function SocialLinks({
  className,
  variant = "bordered",
}: {
  className?: string;
  variant?: "bordered" | "plain";
}) {
  return (
    <div className={cn("inline-flex items-center gap-1.5", className)}>
      {links.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          {...(href.startsWith("http")
            ? { target: "_blank", rel: "noreferrer" }
            : {})}
          className={cn(
            "grid size-10 place-items-center transition-all duration-150",
            variant === "bordered" &&
              "rounded-full border border-line bg-card text-ink-soft shadow-paper hover:-translate-y-0.5 hover:text-ink hover:shadow-lift",
            variant === "plain" && "text-muted hover:text-ink",
          )}
        >
          <Icon className="size-[15px]" strokeWidth={1.6} />
        </a>
      ))}
    </div>
  );
}
