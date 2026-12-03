export const LOGO_SRC = "assets/president-logo-original-transparent.png";

export const NAV_LINKS = [
  { label: "Кто мы", href: "#about" },
  { label: "Условия", href: "/conditions" },
  { label: "Безопасность", href: "#terms-safety" },
  { label: "Отзывы", href: "/reviews" },
  { label: "Вопросы", href: "/faq" },
];

export const CTA = { label: "Хочу попробовать", href: "#apply" };

export const HEADER_SOCIAL = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/president_private_agency/",
    key: "instagram",
  },
  {
    label: "Telegram",
    href: "https://t.me/+XgVJDra3RaljNGUy",
    key: "telegram",
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@president_age/",
    key: "tiktok",
  },
];

export const FOOTER_SOCIAL = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/president_private_agency/",
    key: "instagram",
  },
  {
    label: "Telegram",
    href: "https://t.me/Presidentgroop",
    key: "telegram",
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@president_age/video/7667254160043134230",
    key: "tiktok",
  },
];

export const FOOTER_NAV = [
  { label: "Премиальное сопровождение", href: "/premium-soprovozhdenie-moskva.html" },
  { label: "Условия", href: "/conditions" },
  { label: "Безопасность", href: "/safety" },
  { label: "Отзывы", href: "/reviews" },
  { label: "Вопросы и ответы", href: "/faq" },
  { label: "Форум моделей и эскорт-форум", href: "/forum-presentation/" },
];

export const POLICY_TEXT =
  "Мы используем данные, указанные в заявке (имя, контакты, ответы анкеты), только для связи с вами и организации сотрудничества. Данные не передаются третьим лицам и не используются в иных целях.";

export function go(href) {
  if (!href) return;
  if (href.startsWith("#")) {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", href);
      return;
    }
  }
  window.location.assign(href);
}
