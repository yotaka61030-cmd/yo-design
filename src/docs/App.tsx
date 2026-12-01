import { useEffect, useState, type ComponentType } from "react";
import { Button, Icon, Tooltip } from "../components";
import { ButtonPage, LinkPage } from "./pages/Actions";
import { AvatarPage, BadgePage, CardPage, IconPage, ProgressBarPage, SeparatorPage, TabsPage } from "./pages/Display";
import { CheckboxPage, RadioGroupPage, SelectPage, SwitchPage, TextFieldPage } from "./pages/Forms";
import { ColorsPage, GettingStartedPage, SpacingPage, TypographyPage } from "./pages/Foundations";
import { DialogPage, MenuPage, TooltipPage } from "./pages/Overlays";
import { CompanyProfilePage } from "./pages/Templates";

type PageDef = { id: string; title: string; Component: ComponentType<{ go: (id: string) => void }> };
type Group = { title: string; pages: PageDef[] };

const NAV: Group[] = [
  { title: "Overview", pages: [{ id: "getting-started", title: "Getting started", Component: GettingStartedPage }] },
  {
    title: "Foundations",
    pages: [
      { id: "colors", title: "Color", Component: ColorsPage },
      { id: "typography", title: "Typography", Component: TypographyPage },
      { id: "spacing", title: "Spacing & elevation", Component: SpacingPage },
    ],
  },
  {
    title: "Actions",
    pages: [
      { id: "button", title: "Button", Component: ButtonPage },
      { id: "link", title: "Link", Component: LinkPage },
      { id: "menu", title: "Menu", Component: MenuPage },
    ],
  },
  {
    title: "Forms",
    pages: [
      { id: "text-field", title: "TextField", Component: TextFieldPage },
      { id: "checkbox", title: "Checkbox", Component: CheckboxPage },
      { id: "radio-group", title: "RadioGroup", Component: RadioGroupPage },
      { id: "switch", title: "Switch", Component: SwitchPage },
      { id: "select", title: "Select", Component: SelectPage },
    ],
  },
  {
    title: "Overlays",
    pages: [
      { id: "dialog", title: "Dialog", Component: DialogPage },
      { id: "tooltip", title: "Tooltip", Component: TooltipPage },
    ],
  },
  {
    title: "Layout & display",
    pages: [
      { id: "tabs", title: "Tabs", Component: TabsPage },
      { id: "card", title: "Card", Component: CardPage },
      { id: "badge", title: "Badge", Component: BadgePage },
      { id: "progress-bar", title: "ProgressBar", Component: ProgressBarPage },
      { id: "avatar", title: "Avatar", Component: AvatarPage },
      { id: "separator", title: "Separator", Component: SeparatorPage },
      { id: "icon", title: "Icon", Component: IconPage },
    ],
  },
  {
    title: "Templates",
    pages: [{ id: "company-profile", title: "Company Profile", Component: CompanyProfilePage }],
  },
];

const ALL = NAV.flatMap((g) => g.pages);
const currentId = () => {
  const h = window.location.hash.replace(/^#\/?/, "");
  return ALL.some((p) => p.id === h) ? h : "getting-started";
};

type Theme = "system" | "light" | "dark";

function useTheme(): [Theme, (t: Theme) => void] {
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      return (localStorage.getItem("yo-docs-theme") as Theme) || "system";
    } catch {
      return "system";
    }
  });
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "system") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("yo-docs-theme", theme);
    } catch {
      /* storage blocked */
    }
  }, [theme]);
  return [theme, setTheme];
}

export function App() {
  const [id, setId] = useState(currentId);
  const [theme, setTheme] = useTheme();
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    const onHash = () => {
      setId(currentId());
      setNavOpen(false);
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const page = ALL.find((p) => p.id === id) ?? ALL[0];
  const idx = ALL.indexOf(page);
  const prev = ALL[idx - 1];
  const next = ALL[idx + 1];
  const go = (target: string) => {
    window.location.hash = `/${target}`;
  };

  useEffect(() => {
    document.title = `${page.title} · Yo Design System`;
  }, [page]);

  const nextTheme: Record<Theme, Theme> = { system: "light", light: "dark", dark: "system" };
  const themeLabel: Record<Theme, string> = { system: "Theme: System", light: "Theme: Light", dark: "Theme: Dark" };

  return (
    <div className="docs" data-nav-open={navOpen || undefined}>
      <header className="docs-topbar">
        <div className="docs-topbar__left">
          <Button variant="ghost" size="sm" iconOnly aria-label="Open navigation" className="docs-menu-btn" onPress={() => setNavOpen((o) => !o)}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </Button>
          <a href="#/getting-started" className="docs-brand">
            <span className="docs-brand__mark" aria-hidden="true">Y</span>
            Yo Design <span className="docs-brand__tag">System</span>
          </a>
        </div>
        <div className="docs-topbar__right">
          <div className="docs-theme" role="group" aria-label="Theme">
            {(["system", "light", "dark"] as Theme[]).map((t) => (
              <button key={t} type="button" aria-pressed={theme === t} onClick={() => setTheme(t)}>
                {t[0].toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>
          <Tooltip content={themeLabel[theme]}>
            <Button variant="ghost" size="sm" iconOnly aria-label="Change theme" className="docs-theme-compact" onPress={() => setTheme(nextTheme[theme])}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 3a9 9 0 000 18z" fill="currentColor" />
              </svg>
            </Button>
          </Tooltip>
        </div>
      </header>

      <nav className="docs-nav" aria-label="Documentation">
        {NAV.map((g) => (
          <div key={g.title} className="docs-nav__group">
            <div className="docs-nav__title">{g.title}</div>
            <ul>
              {g.pages.map((p) => (
                <li key={p.id}>
                  <a href={`#/${p.id}`} aria-current={p.id === page.id ? "page" : undefined}>{p.title}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      <div className="docs-scrim" onClick={() => setNavOpen(false)} aria-hidden="true" />

      <main className="docs-main">
        <page.Component key={page.id} go={go} />
        <footer className="docs-pager">
          {prev ? (
            <a href={`#/${prev.id}`} className="docs-pager__link">
              <span>Previous</span>
              <strong><Icon name="chevron-down" style={{ transform: "rotate(90deg)" }} /> {prev.title}</strong>
            </a>
          ) : <span />}
          {next && (
            <a href={`#/${next.id}`} className="docs-pager__link docs-pager__link--next">
              <span>Next</span>
              <strong>{next.title} <Icon name="chevron-down" style={{ transform: "rotate(-90deg)" }} /></strong>
            </a>
          )}
        </footer>
      </main>
    </div>
  );
}
