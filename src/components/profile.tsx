import Image from "next/image";

import { siteConfig } from "@/config/site";
import Section from "@/components/section-animate";
import TextLink from "@/components/text-link";

export default function Profile() {
  return (
    <Section className="pt-16 sm:pt-24">
      <header className="mb-10 flex items-center gap-4">
        <Image
          alt="Profile picture of Facundo Perez Montalvo"
          src="/profile.avif"
          className="size-12 rounded-full object-cover"
          width={48}
          height={48}
          priority
        />
        <div>
          <h1 className="font-medium">{siteConfig.name}</h1>
          <p className="text-muted-foreground">{siteConfig.title}</p>
        </div>
      </header>

      <div className="text-foreground/85 space-y-5 leading-7">
        <p>
          Building product UI at{" "}
          <TextLink href="https://svitla.com">Svitla Systems</TextLink> for a
          family history platform. I built the frontend for its AI features
          (story creation from historical records, a conversational assistant,
          image generation) and own the login and checkout flows around
          them.
        </p>
        <p>
          I care about interfaces that feel considered in production:
          accessible components, fast pages, and code other people enjoy
          reviewing. Based in Argentina, working remotely in English.
        </p>
        <p>
          Open to remote frontend roles on small, product-focused teams. Read
          my <TextLink href="/resume">resume</TextLink> or{" "}
          <TextLink href={siteConfig.links.email}>send me an email</TextLink>.
        </p>
      </div>
    </Section>
  );
}
