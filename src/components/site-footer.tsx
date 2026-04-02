import Link from "next/link";

const footerLinks = [
  { href: "/about", label: "About" },
  { href: "/collections", label: "Collections" },
  { href: "/journal", label: "Journal" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__intro">
          <p className="eyebrow">Well Kept</p>
          <p>
            A library of useful, beautiful things chosen with an editorial eye
            and enough context to make the recommendations meaningful.
          </p>
        </div>

        <div className="site-footer__links">
          {footerLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
