import { groupsOf } from "../catalog";
import { GalleryGroup } from "../gallery";
import type { NavGroup } from "../pages";

export const GROUP_TITLES: Record<string, string> = {
  // elements
  avatars: "Avatars",
  badges: "Badges & status",
  buttons: "Buttons & toggles",
  cards: "Cards",
  forms: "Forms & selects",
  dates: "Dates & scheduling",
  feedback: "Feedback & progress",
  steppers: "Steppers",
  timelines: "Timelines",
  tabs: "Tab bars",
  toolbars: "Toolbars",
  uploads: "Uploads & files",
  modals: "Modals",
  auth: "Auth",
  typography: "Typography",
  search: "Search & command",
  // blocks
  heroes: "Heroes",
  features: "Features",
  marketing: "Social proof & CTA",
  pricing: "Pricing",
  faq: "FAQ",
  footers: "Footers",
  navigation: "Navigation",
  errors: "Error pages",
  contact: "Contact",
  about: "About",
  blog: "Blog",
  ecommerce: "E-commerce",
  profile: "Profiles",
  // dashboard
  tables: "Tables",
  charts: "Charts & metrics",
  monitoring: "Monitoring",
  chat: "Chat & messaging",
  files: "Files",
  layouts: "Layouts",
  mobile: "Mobile screens",
  widgets: "Widgets",
  kanban: "Kanban",
  scheduling: "Calendars",
  // expressive
  text: "Text effects",
  backgrounds: "Backgrounds",
  skeletons: "Skeleton loaders",
};

const anchor = (collection: string, group: string) => `col-${collection}-${group.replace(/\//g, "-")}`;
const title = (group: string) => GROUP_TITLES[group] ?? group.replace(/-/g, " ");

/** Sidebar entries for a collection's ported groups. */
export function collectionNav(collection: string, heading = "Collection"): NavGroup[] {
  const groups = groupsOf(collection, { ported: true });
  if (!groups.length) return [];
  return [{ title: heading, items: groups.map((g) => [anchor(collection, g.group), `${title(g.group)} (${g.items.length})`] as [string, string]) }];
}

/** Every ported group of a collection, rendered as an auto-generated gallery. */
export function Collection({ collection, intro }: { collection: string; intro?: React.ReactNode }) {
  const groups = groupsOf(collection, { ported: true });
  return (
    <div className="flex flex-col">
      {intro}
      {groups.map((g) => (
        <GalleryGroup key={g.group} id={anchor(collection, g.group)} title={title(g.group)} items={g.items} />
      ))}
    </div>
  );
}

export const collectionCount = (collection: string) => groupsOf(collection, { ported: true }).reduce((n, g) => n + g.items.length, 0);
