import CvMenu from "@/components/CvMenu";
import { navLinks, siteConfig } from "@/data/siteConfig";

export default function Header() {
  return (
    <header className="header">
      <b className="name">{siteConfig.name}</b>
      {navLinks.map((link) => (
        <a
          key={link.href}
          href={link.href}
          className={link.wideOnly ? "wide-only" : undefined}
        >
          {link.label}
        </a>
      ))}
      <CvMenu />
    </header>
  );
}
