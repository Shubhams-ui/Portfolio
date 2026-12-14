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
    <div className={cn("inline-flex", className)}>
      {links.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          {...(href.startsWith("http")
            ? { target: "_blank", rel: "noreferrer" }
            : {})}
          className={cn(
            "grid size-10 place-items-center text-muted transition-colors duration-150 hover:text-paper",
            variant === "bordered" &&
              "border border-r-0 border-line last:border-r hover:bg-white/[0.04]",
            variant === "plain" && "hover:text-signal",
          )}
        >
          <Icon className="size-[15px]" strokeWidth={1.6} />
        </a>
      ))}
    </div>
  );
}
