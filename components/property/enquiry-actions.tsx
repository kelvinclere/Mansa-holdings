"use client";

import { areaLabel } from "@/lib/taxonomy";

import { useState } from "react";
import { CalendarDays, Mail, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { mailLink, propertyEnquiryMessage, propertyUrl, telLink, viewingMessage, whatsappLink } from "@/lib/contact";
import { site } from "@/lib/site";
import type { Property } from "@/lib/types";

const timeSlots = ["Morning (9 am – 12 pm)", "Afternoon (12 – 3 pm)", "Late afternoon (3 – 5 pm)", "Saturday morning"];

export function EnquiryActions({ property: p }: { property: Property }) {
  return (
    <div className="grid gap-2.5">
      <Button asChild size="xl" variant="whatsapp">
        <a href={whatsappLink(propertyEnquiryMessage(p))} target="_blank" rel="noopener noreferrer">
          <MessageCircle /> Enquire on WhatsApp
        </a>
      </Button>
      <ScheduleViewing property={p} />
      <div className="grid grid-cols-2 gap-2.5">
        <Button asChild size="xl" variant="outline" className="bg-card px-3">
          <a href={telLink()}>
            <Phone /> Call agent
          </a>
        </Button>
        <Button asChild size="xl" variant="outline" className="bg-card px-3">
          <a
            href={mailLink(
              `Enquiry: ${p.title}, ${p.location.neighbourhood} (Ref ${p.ref})`,
              `Hello ${site.name},\n\nI'm interested in ${p.title} in ${areaLabel(p)} (Ref ${p.ref}).\n${propertyUrl(p)}\n\nPlease send me more details.\n\nThank you.`,
            )}
          >
            <Mail /> Email
          </a>
        </Button>
      </div>
    </div>
  );
}

function ScheduleViewing({ property: p }: { property: Property }) {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [open, setOpen] = useState(false);

  const formattedDate = date
    ? new Date(`${date}T00:00:00`).toLocaleDateString("en-KE", { weekday: "long", day: "numeric", month: "long", year: "numeric" })
    : undefined;
  const href = whatsappLink(viewingMessage(p, formattedDate, time || undefined, name.trim() || undefined));
  const [today, setToday] = useState<string>();
  const onOpenChange = (next: boolean) => {
    if (next) setToday(new Date().toISOString().slice(0, 10));
    setOpen(next);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button size="xl">
          <CalendarDays /> Schedule a viewing
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-ivory sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl font-medium text-forest">Schedule a viewing</DialogTitle>
          <DialogDescription>
            Choose a preferred day and time. We&apos;ll open WhatsApp with your request ready to send, and an agent will
            confirm the appointment.
          </DialogDescription>
        </DialogHeader>
        <form
          className="grid gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            window.open(href, "_blank", "noopener,noreferrer");
            setOpen(false);
          }}
        >
          <div className="grid gap-2">
            <Label htmlFor="v-name">Your name</Label>
            <Input id="v-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className="h-11 bg-card" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="v-date">Preferred date</Label>
            <Input
              id="v-date"
              type="date"
              min={today}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="h-11 bg-card"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="v-time">Preferred time</Label>
            <Select value={time} onValueChange={setTime}>
              <SelectTrigger id="v-time" className="h-11 w-full bg-card">
                <SelectValue placeholder="Any time" />
              </SelectTrigger>
              <SelectContent>
                {timeSlots.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <p className="rounded-md bg-ivory-deep px-3 py-2 text-xs text-muted-foreground">
            Property: {p.title}, {p.location.neighbourhood} · Ref {p.ref}
          </p>
          <DialogFooter>
            <Button type="submit" size="xl" variant="whatsapp" className="w-full">
              <MessageCircle /> Send request on WhatsApp
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
