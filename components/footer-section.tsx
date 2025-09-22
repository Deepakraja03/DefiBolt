import { Pyramid } from "lucide-react";
import Link from "next/link";

interface MenuItem {
  title: string;
  links: {
    text: string;
    url: string;
  }[];
}

interface Footer2Props {
  logo?: {
    url: string;
    src: string;
    alt: string;
    title: string;
  };
  tagline?: string;
  menuItems?: MenuItem[];
  copyright?: string;
  bottomLinks?: {
    text: string;
    url: string;
  }[];
}

const Footer2 = ({
  logo = {
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=face&auto=format",
    alt: "DeFiBolt logo",
    title: "DeFiBolt",
    url: "https://www.defibolt.dev",
  },
  tagline = "Spin up powerful on-chain DeFi tools in seconds.",
  menuItems = [
    {
      title: "Platform",
      links: [
        { text: "Templates", url: "#" },
        { text: "Builder", url: "#" },
        { text: "Gallery", url: "#" },
        { text: "Deploy", url: "#" },
        { text: "Collaborate", url: "#" },
        { text: "Docs", url: "#" },
      ],
    },
    {
      title: "DeFi Tools",
      links: [
        { text: "Swap Widget", url: "#" },
        { text: "Yield Dashboard", url: "#" },
        { text: "Token Airdrop", url: "#" },
        { text: "LP Zapper", url: "#" },
        { text: "DAO Voting", url: "#" },
        { text: "Tip Jars", url: "#" },
      ],
    },
    {
      title: "Resources",
      links: [
        { text: "Help Center", url: "#" },
        { text: "Tutorials", url: "#" },
        { text: "API Docs", url: "#" },
      ],
    },
    {
      title: "Community",
      links: [
        { text: "Discord", url: "#" },
        { text: "Telegram", url: "#" },
        { text: "Twitter", url: "#" },
      ],
    },
  ],
  copyright = "© 2025 DeFiBolt. The instant DeFi builder platform.",
  bottomLinks = [
    { text: "Terms of Use", url: "#" },
    { text: "Privacy Policy", url: "#" },
  ],
}: Footer2Props) => {
  return (
    <section className="py-10 border-t bg-background dark:bg-background-dark">
      <div className="container mx-auto max-w-6xl">
        <footer>
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-6">
            <div className="col-span-2 mb-8 lg:mb-0">
              <div className="flex items-center gap-2 lg:justify-start">
                <Link
                  href="/"
                  aria-label="home"
                  className="flex items-center font-semibold gap-2 text-lg space-x-1"
                >
                  <img src="/logo.png" className="w-8 h-8" />
                  <span className="bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                    DeFiBolt
                  </span>
                </Link>
              </div>
              <p className="mt-4 font-bold">{tagline}</p>
            </div>
            {menuItems.map((section, sectionIdx) => (
              <div key={sectionIdx}>
                <h3 className="mb-4 font-bold">{section.title}</h3>
                <ul className="text-muted-foreground space-y-4">
                  {section.links.map((link, linkIdx) => (
                    <li
                      key={linkIdx}
                      className="hover:text-primary font-medium"
                    >
                      <a href={link.url}>{link.text}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="text-muted-foreground mt-24 flex flex-col justify-between gap-4 border-t pt-8 text-sm font-medium md:flex-row md:items-center">
            <p>{copyright}</p>
            <ul className="flex gap-4">
              {bottomLinks.map((link, linkIdx) => (
                <li key={linkIdx} className="hover:text-primary underline">
                  <a href={link.url}>{link.text}</a>
                </li>
              ))}
            </ul>
          </div>
        </footer>
      </div>
    </section>
  );
};

export { Footer2 };
