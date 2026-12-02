import { Link2, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { Logo } from "@/components/layout/Logo";
import { FacebookIcon, InstagramIcon, LinkedinIcon, YoutubeIcon } from "@/components/ui/SocialIcons";
import { footerLinks } from "@/lib/navigation";
import { fullAddress, siteConfig } from "@/lib/site";

const socialLinks = [
  { label: "Instagram", href: siteConfig.social.instagram, Icon: InstagramIcon },
  { label: "Facebook", href: siteConfig.social.facebook, Icon: FacebookIcon },
  { label: "YouTube", href: siteConfig.social.youtube, Icon: YoutubeIcon },
  { label: "LinkedIn", href: siteConfig.social.linkedin, Icon: LinkedinIcon },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo />
            <p>
              A twelve-year-old cow sanctuary near Hyderabad, offering lifelong shelter and
              medical care to rescued, abandoned and elderly cattle.
            </p>
            <p className="footer__tagline deva">गौ सेवा सर्वदा · सेवा ही साधना है</p>
            <div className="social-links" aria-label="Social media">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={`${label} (opens in a new tab)`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon aria-hidden="true" />
                </a>
              ))}
            </div>
            <ul className="footer__contact-list">
              <li>
                <MapPin aria-hidden="true" />
                <span>{fullAddress}</span>
              </li>
              <li>
                <Phone aria-hidden="true" />
                <a href={`tel:${siteConfig.contact.phoneHref}`}>{siteConfig.contact.phoneDisplay}</a>
              </li>
              <li>
                <Mail aria-hidden="true" />
                <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>
              </li>
              <li>
                <Link2 aria-hidden="true" />
                <Link href="/transparency">Registrations and annual reports</Link>
              </li>
            </ul>
          </div>

          <div className="footer__grid">
            <div className="footer__col">
              <h3>Explore</h3>
              <div className="footer__links">
                {footerLinks.explore.map((link) => (
                  <Link key={link.href} href={link.href}>
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="footer__col">
              <h3>Get involved</h3>
              <div className="footer__links">
                {footerLinks.support.map((link) => (
                  <Link key={link.href} href={link.href}>
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="footer__col">
              <h3>Trust</h3>
              <div className="footer__links">
                {footerLinks.trust.map((link) => (
                  <Link key={link.href} href={link.href}>
                    {link.label}
                  </Link>
                ))}
              </div>
              <p className="footer__registration">
                <span className="deva">80G &amp; 12A </span>
                registration details are available on the transparency page.
              </p>
            </div>
          </div>
        </div>

        <div className="footer__newsletter">
          <div>
            <h3>A letter from the goshala</h3>
            <p>
              One thoughtful update each month: new rescues, senior-cow stories and what the
              herd needs next. No noise, no daily fundraising appeals.
            </p>
          </div>
          <NewsletterForm />
        </div>

        <div className="footer__bottom">
          <p className="footer__regs">
            © {year} {siteConfig.name}. {siteConfig.legalName}. {siteConfig.registration.trust}.{" "}
            {siteConfig.registration.eightyG}. This is a demonstration website — photographs,
            stories, telephone numbers and registration details are placeholders and no payments
            are processed.
          </p>
          <div className="footer__legal">
            <Link href="/privacy-policy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/refund-policy">Refunds</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}