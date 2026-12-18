"use client";

import { useState } from "react";
import { Mail, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { counties } from "@/lib/taxonomy";
import { mailLink, whatsappLink } from "@/lib/contact";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const interests = [
  "Buying a home",
  "Renting a home",
  "Buying or leasing commercial property",
  "Letting or selling my property",
  "Property management",
  "Real estate consultancy",
];

/**
 * There is no backend: the form composes a message and hands it to WhatsApp
 * or the visitor's email app, so the enquiry reaches the team directly.
 */
export function EnquiryForm({ className, tone = "light" }: { className?: string; tone?: "light" | "card" }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState(interests[0]);
  const [location, setLocation] = useState("Anywhere in Kenya");
  const [budget, setBudget] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const body = () =>
    [
      `Hello ${site.name},`,
      ``,
      `I'm interested in: ${interest}`,
      `Location: ${location}`,
      budget ? `Budget: ${budget}` : null,
      message ? `\n${message.trim()}` : null,
      ``,
      `Name: ${name.trim()}`,
      phone ? `Phone: ${phone.trim()}` : null,
    ]
      .filter((l) => l !== null)
      .join("\n");

  const validate = () => {
    if (!name.trim()) {
      setError("Please enter your name so we know who to reply to.");
      return false;
    }
    setError("");
    return true;
  };

  const sendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    window.open(whatsappLink(body()), "_blank", "noopener,noreferrer");
  };

  const sendEmail = () => {
    if (!validate()) return;
    window.location.href = mailLink(`Property enquiry: ${interest}`, body());
  };

  const field = tone === "card" ? "bg-ivory/50" : "bg-card";

  return (
    <form onSubmit={sendWhatsApp} className={cn("grid gap-5", className)} noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="e-name">Full name</Label>
          <Input
            id="e-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            required
            aria-invalid={!!error || undefined}
            aria-describedby={error ? "e-error" : undefined}
            className={cn("h-11", field)}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="e-phone">Phone (optional)</Label>
          <Input
            id="e-phone"
            type="tel"
            inputMode="tel"
            placeholder="+254 7XX XXX XXX"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            autoComplete="tel"
            className={cn("h-11", field)}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="e-interest">I&apos;m interested in</Label>
          <Select value={interest} onValueChange={setInterest}>
            <SelectTrigger id="e-interest" className={cn("h-11 w-full", field)}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {interests.map((i) => (
                <SelectItem key={i} value={i}>
                  {i}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="e-location">Preferred location</Label>
          <Select value={location} onValueChange={setLocation}>
            <SelectTrigger id="e-location" className={cn("h-11 w-full", field)}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Anywhere in Kenya">Anywhere in Kenya</SelectItem>
              {Object.values(counties).map((c) => (
                <SelectItem key={c.name} value={c.name}>
                  {c.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="e-budget">Budget (optional)</Label>
        <Input
          id="e-budget"
          placeholder="e.g. KES 20M to buy, or KES 120,000 per month"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          className={cn("h-11", field)}
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="e-message">Message</Label>
        <Textarea
          id="e-message"
          rows={4}
          placeholder="Tell us what you're looking for: bedrooms, size, move-in date, must-haves…"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={field}
        />
      </div>
      {error && (
        <p id="e-error" role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button type="submit" size="xl" variant="whatsapp" className="sm:flex-1">
          <MessageCircle /> Send via WhatsApp
        </Button>
        <Button type="button" size="xl" variant="outline" className="bg-card sm:flex-1" onClick={sendEmail}>
          <Mail /> Send via email
        </Button>
      </div>
      <p className="text-xs text-muted-foreground">
        Your message opens in WhatsApp or your email app, ready to send. Nothing is stored on this website.
      </p>
    </form>
  );
}
