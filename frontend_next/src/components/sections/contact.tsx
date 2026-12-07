"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Loader2, Mail, Phone, Send } from "lucide-react";
import { toast } from "sonner";
import { siteConfig } from "@/config/site";
import { HONEYPOT_FIELD } from "../../../app/api/contact/validate";
import { fadeUp, stagger } from "@/lib/motion";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const contactCards = [
  { href: `mailto:${siteConfig.contact.email}`, label: "Email", value: siteConfig.contact.email, icon: Mail },
  { href: siteConfig.contact.phoneHref, label: "Phone", value: siteConfig.contact.phone, icon: Phone },
];

export function Contact() {
  const [sending, setSending] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const { error } = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(error || "Something went wrong. Please try again.");
      }
      form.reset();
      toast.success("Message sent — thanks! I'll get back to you soon.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <Section id="contact" className="bg-surface/60">
      <SectionHeading>
        Let&apos;s <span>Talk</span>
      </SectionHeading>

      <div className="mt-12 grid w-full max-w-5xl items-start gap-8 lg:grid-cols-5">
        {/* Left: intro + direct contact */}
        <motion.div variants={stagger(0.1)} className="flex flex-col gap-4 lg:col-span-2">
          <motion.div variants={fadeUp} className="mb-2">
            <h3 className="text-2xl font-bold tracking-tight">Have something in mind?</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              Got a project, an idea, or just want to say hi? Send a message or reach out directly —
              I&apos;ll get back to you.
            </p>
          </motion.div>

          {contactCards.map(({ href, label, value, icon: Icon }) => (
            <motion.a
              key={href}
              href={href}
              variants={fadeUp}
              whileHover={{ x: 4 }}
              className="group flex items-center gap-4 rounded-xl border bg-card/80 p-4 shadow-sm backdrop-blur-md transition-[border-color,box-shadow] hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {label}
                </span>
                <span className="block truncate font-medium">{value}</span>
              </span>
              <ArrowUpRight className="ml-auto size-4 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
            </motion.a>
          ))}
        </motion.div>

        {/* Right: form */}
        <motion.div variants={fadeUp} className="lg:col-span-3">
          <Card className="bg-card/80 p-6 shadow-lg backdrop-blur-md sm:p-8">
            <form onSubmit={handleSubmit} className="relative flex flex-col gap-5">
              {/* Honeypot: off-screen and skipped by keyboard/screen readers; only bots fill it. */}
              <div aria-hidden className="absolute left-[-9999px] size-px overflow-hidden">
                <label>
                  Website
                  <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
                </label>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="contact-name">Name</Label>
                  {/* suppressHydrationWarning: autofill/temp-mail extensions inject attributes into fields. */}
                  <Input
                    id="contact-name"
                    name="name"
                    placeholder="Your name"
                    autoComplete="name"
                    required
                    maxLength={100}
                    suppressHydrationWarning
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="contact-email">Email</Label>
                  <Input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    maxLength={200}
                    suppressHydrationWarning
                  />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="contact-message">Message</Label>
                <Textarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell me a bit about it…"
                  required
                  maxLength={5000}
                  className="min-h-36 resize-y"
                />
              </div>
              <Button type="submit" size="lg" disabled={sending} className="group w-full sm:w-auto sm:self-end">
                {sending ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  <Send className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1" />
                )}
                {sending ? "Sending…" : "Send Message"}
              </Button>
            </form>
          </Card>
        </motion.div>
      </div>
    </Section>
  );
}
