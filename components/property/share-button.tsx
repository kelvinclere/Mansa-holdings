"use client";

import { useState } from "react";
import { Check, Copy, Link2, Mail, MessageCircle, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export function ShareButton({ title, url, className }: { title: string; url: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const [canNativeShare, setCanNativeShare] = useState(false);
  const [href, setHref] = useState(url);

  const onOpenChange = (open: boolean) => {
    if (!open) return;
    // Share the address the visitor is actually on (works on any domain or preview URL).
    setHref(window.location.href.split("#")[0]);
    setCanNativeShare(typeof navigator.share === "function");
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(href);
    } catch {
      const input = document.createElement("input");
      input.value = href;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      input.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const text = `${title}`;
  const e = encodeURIComponent;
  const links = [
    { label: "WhatsApp", icon: MessageCircle, href: `https://wa.me/?text=${e(`${text} ${href}`)}` },
    { label: "Email", icon: Mail, href: `mailto:?subject=${e(text)}&body=${e(`I thought you might like this property:\n\n${text}\n${href}`)}` },
    { label: "Facebook", icon: Link2, href: `https://www.facebook.com/sharer/sharer.php?u=${e(href)}` },
    { label: "X", icon: Link2, href: `https://x.com/intent/post?text=${e(text)}&url=${e(href)}` },
    { label: "LinkedIn", icon: Link2, href: `https://www.linkedin.com/sharing/share-offsite/?url=${e(href)}` },
  ];

  return (
    <Dialog onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button variant="outline" size="lg" className={cn("bg-card", className)}>
          <Share2 /> Share
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-ivory sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl font-medium text-forest">Share this property</DialogTitle>
          <DialogDescription>{title}</DialogDescription>
        </DialogHeader>
        <div className="flex gap-2">
          <input
            readOnly
            value={href}
            aria-label="Property link"
            className="h-10 min-w-0 flex-1 rounded-md border border-input bg-card px-3 text-sm text-muted-foreground"
            onFocus={(ev) => ev.currentTarget.select()}
          />
          <Button onClick={copy} size="lg" aria-live="polite">
            {copied ? <Check /> : <Copy />} {copied ? "Copied" : "Copy"}
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {links.map(({ label, icon: Icon, href: link }) => (
            <Button key={label} asChild variant="outline" size="lg" className="justify-start bg-card">
              <a href={link} target={label === "Email" ? undefined : "_blank"} rel="noopener noreferrer">
                <Icon /> {label}
              </a>
            </Button>
          ))}
          {canNativeShare && (
            <Button
              variant="outline"
              size="lg"
              className="justify-start bg-card"
              onClick={() => navigator.share({ title, url: href }).catch(() => {})}
            >
              <Share2 /> More…
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
