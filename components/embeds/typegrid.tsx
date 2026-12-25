import html from "./typegrid/page.html?raw";
import { TypegridPage } from "./typegrid-page";

/** Live components for this project's page, by name. See components/embeds/index.tsx. */
export const embeds: Record<string, () => React.ReactNode> = {
  page: () => <TypegridPage html={html} />,
};
