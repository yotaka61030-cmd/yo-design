import { useEffect, useRef } from "react";
import {
  Tab as RACTab,
  TabList as RACTabList,
  TabPanel as RACTabPanel,
  Tabs as RACTabs,
  type TabListProps,
  type TabPanelProps,
  type TabProps,
  type TabsProps,
} from "react-aria-components";
import { withBase } from "../utils/cx";
import "./Tabs.css";

/** Tabs — built on React Aria `Tabs`. Arrow keys move between tabs; Home/End jump. */
export function Tabs({ className, ...props }: TabsProps) {
  return <RACTabs {...props} className={withBase("yo-tabs", className)} />;
}
export function TabList<T extends object>({ className, ...props }: TabListProps<T>) {
  return <RACTabList {...props} className={withBase("yo-tablist", className)} />;
}
/** Scroll the tab list (only that, never the page) so the selected tab is visible. */
function KeepInView({ active, target }: { active: boolean; target: React.RefObject<HTMLDivElement | null> }) {
  useEffect(() => {
    const tab = target.current;
    const list = tab?.parentElement;
    if (!active || !tab || !list || list.scrollWidth <= list.clientWidth) return;
    const t = tab.getBoundingClientRect();
    const l = list.getBoundingClientRect();
    if (t.left < l.left) list.scrollLeft += t.left - l.left - 16;
    else if (t.right > l.right) list.scrollLeft += t.right - l.right + 16;
  }, [active, target]);
  return null;
}

export function Tab({ className, children, ...props }: TabProps) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <RACTab {...props} ref={ref} className={withBase("yo-tab", className)}>
      {(renderProps) => (
        <>
          <KeepInView active={renderProps.isSelected} target={ref} />
          {typeof children === "function" ? children(renderProps) : children}
        </>
      )}
    </RACTab>
  );
}
export function TabPanel({ className, ...props }: TabPanelProps) {
  return <RACTabPanel {...props} className={withBase("yo-tabpanel", className)} />;
}
