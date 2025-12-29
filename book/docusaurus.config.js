// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking

import { themes as prismThemes } from "prism-react-renderer";

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: "Physical AI Book",
  tagline:
    "A hands-on guide to building AI agents that interact with the physical world",
  favicon: "img/favicon.ico",

  url: "https://sarimofficial.github.io",
  baseUrl: "/",
  organizationName: "sarimofficial",
  projectName: "Hackathon-ai-native-book",

  onBrokenLinks: "warn",
  onBrokenMarkdownLinks: "warn",

  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  presets: [
    [
      "classic",
      {
        docs: {
          sidebarPath: require.resolve("./sidebars.js"),
          editUrl:
            "https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/",
        },
        blog: {
          showReadingTime: true,
          editUrl:
            "https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/",
        },
        theme: {
          customCss: require.resolve("./src/css/custom.css"),
        },
      },
    ],
  ],

  themeConfig: {
    image: "img/docusaurus-social-card.jpg",
    navbar: {
      title: "🧠 Home",
      
      items: [
        {
          type: "docSidebar",
          sidebarId: "tutorialSidebar",
          position: "left",
          label: "Book",
        },
        { to: "/blog", label: "Blog", position: "left" },
        {
          href: "https://github.com/sarimofficial",
          label: "GitHub",
          position: "right",
        },
        // Right side (Auth)
    {
      to: '/login',
      label: 'Login',
      position: 'right',
    },
    {
      to: '/signup',
      label: 'Signup',
      position: 'right',
    },
      ],
    },
    footer: {
      style: "light",
      links: [
        {
          title: "Docs",
          items: [{ label: "Book", to: "/docs/category/introduction" }],
        },
        {
          title: "Community",
          items: [
            {
              label: "Stack Overflow",
              href: "https://stackoverflow.com/questions/tagged/docusaurus",
            },
            {
              label: "Discord",
              href: "https://discordapp.com/invite/docusaurus",
            },
            {
              label: "Twitter",
              href: "https://twitter.com/docusaurus",
            },
          ],
        },
        {
          title: "More",
          items: [
            { label: "Blog", to: "/blog" },
            { label: "GitHub", href: "https://github.com/facebook/docusaurus" },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} 
 2026 All Right Received — Muhammad Sarim.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  },
};

export default config;
