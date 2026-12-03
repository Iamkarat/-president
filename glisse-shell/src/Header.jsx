import { useEffect, useState } from "react";
import { Button, Menu, Toolbar } from "glisse";
import { InstagramIcon, MenuIcon, TelegramIcon, TikTokIcon } from "./icons.jsx";
import { CTA, HEADER_SOCIAL, LOGO_SRC, NAV_LINKS, go } from "./links.js";

const SOCIAL_ICONS = {
  instagram: <InstagramIcon />,
  telegram: <TelegramIcon />,
  tiktok: <TikTokIcon />,
};

function useIsCompact(query = "(max-width: 850px)") {
  const [compact, setCompact] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia(query).matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setCompact(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [query]);

  return compact;
}

function LogoMark() {
  return (
    <a className="glisse-logo-link" href="/" aria-label="PRESIDENT AGENCY">
      <img
        className="glisse-logo"
        src={LOGO_SRC}
        alt="PRESIDENT"
        width={320}
        height={320}
        decoding="async"
        fetchPriority="high"
      />
    </a>
  );
}

export function Header() {
  const compact = useIsCompact();

  const socialItems = HEADER_SOCIAL.map((item) => ({
    label: item.label,
    icon: SOCIAL_ICONS[item.key],
    href: item.href,
    target: "_blank",
  }));

  const navItems = NAV_LINKS.map((item) => ({
    label: item.label,
    href: item.href,
  }));

  const menuItems = [
    ...NAV_LINKS.map((item) => ({
      label: item.label,
      onSelect: () => go(item.href),
    })),
    "separator",
    {
      label: CTA.label,
      onSelect: () => go(CTA.href),
    },
    "separator",
    ...HEADER_SOCIAL.map((item) => ({
      label: item.label,
      icon: SOCIAL_ICONS[item.key],
      onSelect: () => window.open(item.href, "_blank", "noopener,noreferrer"),
    })),
  ];

  if (compact) {
    return (
      <div className="glisse-header-bar" data-theme="dark">
        <LogoMark />
        <div className="glisse-header-actions">
          <Button variant="filled" size="sm" onClick={() => go(CTA.href)}>
            {CTA.label}
          </Button>
          <Menu aria-label="Меню сайта" icon={<MenuIcon />} align="end" items={menuItems} />
        </div>
      </div>
    );
  }

  return (
    <div className="glisse-header-bar" data-theme="dark">
      <Toolbar
        aria-label="Основная навигация"
        className="glisse-toolbar"
        items={[
          <LogoMark key="logo" />,
          socialItems,
          "spacer",
          navItems,
          <Button key="cta" variant="filled" size="sm" onClick={() => go(CTA.href)}>
            {CTA.label}
          </Button>,
        ]}
      />
    </div>
  );
}
