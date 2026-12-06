"use client";

import { useState } from "react";
import { Copy, Linkedin, Share2 } from "lucide-react";

export default function BlogPostActions({ postUrl }: { postUrl: string }) {
  const [copied, setCopied] = useState(false);
  const shareUrl = encodeURIComponent(postUrl);
  const shareText = encodeURIComponent("Check out this article");
  const copyLink = async () => {
    await navigator.clipboard.writeText(postUrl);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return <div className="my-6 flex flex-wrap items-center gap-3" aria-label="Share this article">
    <Share2 className="h-4 w-4 text-text-muted" />
    <a className="rounded border border-border px-3 py-2 text-sm focus-visible:outline focus-visible:outline-2" aria-label="Share on LinkedIn" href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`} target="_blank" rel="noreferrer"><Linkedin className="inline h-4 w-4" /> LinkedIn</a>
    <a className="rounded border border-border px-3 py-2 text-sm focus-visible:outline focus-visible:outline-2" aria-label="Share on X" href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareText}`} target="_blank" rel="noreferrer">X</a>
    <a className="rounded border border-border px-3 py-2 text-sm focus-visible:outline focus-visible:outline-2" aria-label="Share on WhatsApp" href={`https://wa.me/?text=${shareText}%20${shareUrl}`} target="_blank" rel="noreferrer">WhatsApp</a>
    <button className="rounded border border-border px-3 py-2 text-sm focus-visible:outline focus-visible:outline-2" aria-label="Copy article link" onClick={copyLink}><Copy className="inline h-4 w-4" /> Copy link</button>
    {copied && <span role="status" className="text-sm text-primary">Link copied</span>}
  </div>;
}
