import CvMenu from "@/components/CvMenu";
import NavLinks from "@/components/NavLinks";
import { siteConfig } from "@/data/siteConfig";

export default function Header() {
  return (
    <header className="header">
      <a className="name" href="#top">
        {siteConfig.name}
      </a>
      <NavLinks />
      <CvMenu />
    </header>
  );
}
