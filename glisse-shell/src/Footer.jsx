import { useState } from "react";
import { Button, Dialog, Glass, Toolbar } from "glisse";
import { InstagramIcon, TelegramIcon, TikTokIcon } from "./icons.jsx";
import {
  FOOTER_NAV,
  FOOTER_SOCIAL,
  LOGO_SRC,
  POLICY_TEXT,
  go,
} from "./links.js";

const SOCIAL_ICONS = {
  instagram: <InstagramIcon />,
  telegram: <TelegramIcon />,
  tiktok: <TikTokIcon />,
};

export function Footer() {
  const [policyOpen, setPolicyOpen] = useState(false);

  const socialItems = FOOTER_SOCIAL.map((item) => ({
    label: item.label,
    icon: SOCIAL_ICONS[item.key],
    href: item.href,
    target: "_blank",
  }));

  return (
    <div className="glisse-footer" data-theme="dark">
      <div
        className="glisse-footer-backdrop"
        data-glisse-backdrop=""
        aria-hidden="true"
      />

      <Glass className="glisse-footer-card" style={{ borderRadius: 28 }}>
        <div className="glisse-footer-top">
          <img
            className="glisse-footer-logo"
            src={LOGO_SRC}
            alt="PRESIDENT AGENCY"
            width={320}
            height={320}
            decoding="async"
            loading="lazy"
          />
          <p className="glisse-footer-disclaimer">
            Сайт строго для лиц 18+. Агентство не оказывает услуги интимного характера.
            Знакомства, встречи и общение только по обоюдному согласию.
          </p>
        </div>

        <Toolbar
          aria-label="Социальные сети"
          className="glisse-footer-social"
          items={[socialItems]}
        />

        <nav className="glisse-footer-nav" aria-label="Разделы сайта">
          {FOOTER_NAV.map((item) => (
            <Button key={item.href} size="sm" onClick={() => go(item.href)}>
              {item.label}
            </Button>
          ))}
        </nav>

        <div className="glisse-footer-bottom">
          <div className="glisse-footer-copy">© 2026 PRESIDENT AGENCY</div>
          <Button size="sm" onClick={() => setPolicyOpen(true)}>
            Политика конфиденциальности
          </Button>
        </div>
      </Glass>

      <Dialog
        open={policyOpen}
        onOpenChange={setPolicyOpen}
        title="Политика конфиденциальности"
        description={POLICY_TEXT}
        actions={
          <Button variant="filled" onClick={() => setPolicyOpen(false)}>
            Закрыть
          </Button>
        }
      />
    </div>
  );
}
