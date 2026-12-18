import type { PluginClientContext } from "@getpaseo/plugin/client";
import { ArchivePill } from "./client/archive-pill";
import { ArchiveSettings } from "./client/settings-screen";

export default function contribute(client: PluginClientContext) {
  const stopPill = client.addComposerPillItem({
    id: "archive",
    title: "Archive session",
    Component: ArchivePill,
  });
  const stopSettings = client.addSettingsScreen({
    id: "archive",
    title: "Archive button",
    icon: "Archive",
    Component: ArchiveSettings,
  });
  return () => {
    stopSettings();
    stopPill();
  };
}
