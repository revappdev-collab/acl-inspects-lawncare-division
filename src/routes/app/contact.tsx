import { createFileRoute } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { CallTextBar } from "@/components/app/CallTextBar";
import {
  AppHeader,
  Button,
  Input,
  ScreenContainer,
  TextArea,
  useEdgeSwipeBack,
} from "@/components/app/primitives";
import { CONTACT } from "@/config/brand";
import { BOOK_SERVICES, PROPERTY_TYPES } from "@/data/content";
import { useApp } from "@/lib/store";

export const Route = createFileRoute("/app/contact")({
  component: ContactScreen,
});

function ContactScreen() {
  useEdgeSwipeBack();
  const { pushToast, user } = useApp();
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [propertyType, setPropertyType] = useState<string>(PROPERTY_TYPES[0]);
  const [service, setService] = useState<string>(BOOK_SERVICES[0]);
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  const mapsUrl = `https://maps.apple.com/?q=${encodeURIComponent(CONTACT.mapsQuery)}`;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    window.setTimeout(() => {
      setSending(false);
      setMessage("");
      pushToast("Request sent", "We'll reply within 24 hours.", "success");
    }, 400);
  };

  return (
    <ScreenContainer callBarPadding>
      <AppHeader title="Contact" back />
      <div className="space-y-6 px-4 pb-10 pt-2">
        <div className="overflow-hidden rounded-xl bg-card">
          <a
            href={`tel:${CONTACT.callTel}`}
            className="pressable flex items-center gap-3 border-b border-divider/70 px-4 py-3.5"
          >
            <Phone size={18} className="text-primary" />
            <div>
              <div className="text-[13px] text-text-secondary">Call Us</div>
              <div className="text-[16px] font-medium text-foreground">{CONTACT.callDisplay}</div>
            </div>
          </a>
          <a
            href={`sms:${CONTACT.textSms}`}
            className="pressable flex items-center gap-3 border-b border-divider/70 px-4 py-3.5"
          >
            <Phone size={18} className="text-primary" />
            <div>
              <div className="text-[13px] text-text-secondary">Text Us</div>
              <div className="text-[16px] font-medium text-foreground">{CONTACT.textDisplay}</div>
            </div>
          </a>
          <a
            href={`mailto:${CONTACT.email}`}
            className="pressable flex items-center gap-3 border-b border-divider/70 px-4 py-3.5"
          >
            <Mail size={18} className="text-primary" />
            <div>
              <div className="text-[13px] text-text-secondary">Email</div>
              <div className="text-[16px] font-medium text-foreground">{CONTACT.email}</div>
            </div>
          </a>
          <div className="flex items-start gap-3 px-4 py-3.5">
            <MapPin size={18} className="mt-0.5 shrink-0 text-primary" />
            <div>
              <div className="text-[13px] text-text-secondary">Office</div>
              {CONTACT.officeLines.map((line) => (
                <div key={line} className="text-[16px] text-foreground">
                  {line}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-divider">
          <div className="relative h-40 bg-muted">
            <iframe
              title="Office map"
              className="h-full w-full border-0 grayscale-[20%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(CONTACT.mapsQuery)}&z=14&output=embed`}
            />
          </div>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="pressable block px-4 py-3.5 text-center text-[16px] font-semibold text-primary"
          >
            Get Directions
          </a>
        </div>

        <div className="rounded-xl bg-card px-4 py-3.5">
          <div className="text-[13px] text-text-secondary">Business Hours</div>
          <div className="mt-0.5 text-[16px] font-medium text-foreground">{CONTACT.hours}</div>
        </div>

        <form className="space-y-3" onSubmit={submit}>
          <h3 className="text-[18px] font-semibold text-foreground">Send a Message</h3>
          <Input label="Full Name" value={name} onChange={(e) => setName(e.target.value)} />
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input
            label="Phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <label className="block w-full">
            <span className="mb-1.5 block text-[13px] font-medium text-text-secondary">
              Property Type
            </span>
            <select
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
              className="h-[50px] w-full rounded-xl border border-divider bg-surface px-4 text-[16px] text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            >
              {PROPERTY_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>
          <label className="block w-full">
            <span className="mb-1.5 block text-[13px] font-medium text-text-secondary">
              Primary Service
            </span>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="h-[50px] w-full rounded-xl border border-divider bg-surface px-4 text-[16px] text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            >
              {BOOK_SERVICES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>
          <TextArea
            label="Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us about your property…"
          />
          <Button type="submit" full loading={sending}>
            Send My Request
          </Button>
        </form>

        <div className="flex items-center justify-center gap-4 pb-4">
          <a
            href={CONTACT.social.facebook}
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-muted text-primary"
          >
            <Facebook size={20} />
          </a>
          <a
            href={CONTACT.social.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-muted text-primary"
          >
            <Instagram size={20} />
          </a>
          <a
            href={CONTACT.social.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-muted text-primary"
          >
            <Linkedin size={20} />
          </a>
        </div>
      </div>
      <CallTextBar />
    </ScreenContainer>
  );
}
