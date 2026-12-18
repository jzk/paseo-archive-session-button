import { type PluginSurfaceProps, useSettings } from "@getpaseo/plugin/client";
import { SettingsCard, SettingsRow, SettingsSection, SettingsSwitch } from "@getpaseo/plugin/client/ui";
import { Text } from "react-native";
import { preferences } from "../shared/settings";

export function ArchiveSettings({ theme }: PluginSurfaceProps) {
  const settings = useSettings(preferences);
  if (settings.status === "loading") {
    return <Text style={{ color: theme.colors.foregroundMuted }}>Loading…</Text>;
  }
  if (settings.status !== "ready") {
    return (
      <SettingsSection title="Archive button">
        <SettingsCard>
          <SettingsRow
            label="Settings unavailable"
            error={String(settings.error)}
          />
        </SettingsCard>
      </SettingsSection>
    );
  }
  const { values, revision } = settings;
  const set = (patch: Partial<typeof values>) => settings.save({ ...values, ...patch }, revision);
  return (
    <SettingsSection title="Archive button">
      <SettingsCard>
        {settings.saveError ? (
          <SettingsRow label="Could not save" error={settings.saveError} />
        ) : null}
        <SettingsSwitch
          label="Confirm before archiving"
          hint="Ask first, so a misclick does not archive the session."
          value={values.confirmBeforeArchive}
          onValueChange={(confirmBeforeArchive) => set({ confirmBeforeArchive })}
        />
        <SettingsSwitch
          label="Hide while the agent is running"
          hint="Only offer the button when the session is idle."
          value={values.hideWhileRunning}
          onValueChange={(hideWhileRunning) => set({ hideWhileRunning })}
        />
      </SettingsCard>
    </SettingsSection>
  );
}
