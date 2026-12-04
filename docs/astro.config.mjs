// @ts-check
import { defineConfig } from "astro/config";
import docsTheme from "astro-pigment";
import umami from "@yeskunall/astro-umami";

const DOMAIN = "typed-channel.psdcoder.dev";

export default defineConfig({
  site: `https://${DOMAIN}`,
  integrations: [
    docsTheme({
      project: {
        name: "typed-channel",
        description:
          "A type-safe communication channel for sending and receiving messages between different contexts in a TypeScript environment",
        license: {
          name: "MIT",
          url: "https://github.com/psd-coder/typed-channel/blob/main/LICENSE.md",
        },
        github: { user: "psd-coder", repository: "typed-channel" },
      },
      docs: {
        navLinks: [
          { href: "/", label: "Getting started" },
          { href: "/guides", label: "Guides" },
        ],
      },
      author: { name: "Pavel Grinchenko", url: "https://x.com/psd_coder" },
      credits: [{ name: "Evil Martians", url: "https://evilmartians.com/" }],
      logo: "./src/assets/logo.svg",
      meta: {
        icon: "./src/assets/favicon.svg",
        og: {
          image: {
            logo: "./src/assets/logo-og.svg",
          },
        },
      },
    }),
    umami({
      id: "badab5f8-b84a-4b79-b79f-bc76c837b6a4",
      endpointUrl: "https://t.psdcoder.dev",
      trackerScriptName: "p.js",
      domains: [DOMAIN],
    }),
  ],
});
