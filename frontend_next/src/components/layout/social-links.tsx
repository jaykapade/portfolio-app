"use client";

import { motion } from "framer-motion";
import { FileUser } from "lucide-react";
import { SiGithub, SiInstagram } from "react-icons/si";
import { siteConfig } from "@/config/site";
import { scaleIn, stagger } from "@/lib/motion";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

// `action` says what clicking does; it's the tooltip text and the accessible name.
const links = [
  { href: siteConfig.links.resume, action: "Download resume", icon: FileUser },
  { href: siteConfig.links.github, action: "Visit GitHub", icon: SiGithub },
  {
    href: siteConfig.links.instagram,
    action: "Follow on Instagram",
    icon: SiInstagram,
  },
];

/** Fixed column of social links, bottom-left on larger screens. */
export function SocialLinks() {
  return (
    <motion.ul
      variants={stagger(0.1, 0.8)}
      initial="hidden"
      animate="show"
      className="fixed bottom-4 left-4 z-30 hidden flex-col gap-2 sm:flex"
    >
      {links.map(({ href, action, icon: Icon }) => (
        <motion.li
          key={href}
          variants={scaleIn}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.95 }}
        >
          {/* Radix opens the tooltip on hover and on keyboard focus. */}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                asChild
                variant="outline"
                size="icon"
                className="rounded-full bg-card/80 text-muted-foreground backdrop-blur-md hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:border-primary focus-visible:bg-primary focus-visible:text-primary-foreground"
              >
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={action}
                >
                  <Icon />
                </a>
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right" className="font-medium">
              {action}
            </TooltipContent>
          </Tooltip>
        </motion.li>
      ))}
    </motion.ul>
  );
}
