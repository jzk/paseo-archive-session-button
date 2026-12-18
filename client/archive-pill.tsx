import {
  type PluginComposerPillItemProps,
  type PluginComposerPillPopoverProps,
  useAgent,
  usePaseo,
  useSettings,
} from "@getpaseo/plugin/client";
import { ComposerPill, useToast } from "@getpaseo/plugin/client/ui";
import { Pressable, Text, View } from "react-native";
import { preferences } from "../shared/settings";

const defaults = preferences.schema.parse({});

function ConfirmArchive({ theme, agentId, close }: PluginComposerPillPopoverProps) {
  const paseo = usePaseo();
  const toast = useToast();
  const button = {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
    backgroundColor: theme.colors.surface1,
  };
  return (
    <View style={{ padding: 12, gap: 12 }}>
      <Text style={{ color: theme.colors.foreground, fontSize: theme.fontSize?.base ?? 14 }}>
        Archive this session?
      </Text>
      <View style={{ flexDirection: "row", gap: 8 }}>
        <Pressable accessibilityRole="button" style={button} onPress={close}>
          <Text style={{ color: theme.colors.foregroundMuted }}>Cancel</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          style={button}
          onPress={async () => {
            if (!agentId) return;
            try {
              await paseo.agents.ref(agentId).archive();
              close();
            } catch (error) {
              toast.error(`Archive failed: ${error instanceof Error ? error.message : String(error)}`);
            }
          }}
        >
          <Text style={{ color: theme.colors.foreground }}>Archive</Text>
        </Pressable>
      </View>
    </View>
  );
}

export function ArchivePill({ agentId, openPopover }: PluginComposerPillItemProps) {
  const paseo = usePaseo();
  const settings = useSettings(preferences);
  const running = useAgent(agentId ?? "", (agent) => agent.status === "running");
  if (!agentId || settings.status === "loading") return null;

  const { confirmBeforeArchive, hideWhileRunning } =
    settings.status === "ready" ? settings.values : defaults;
  if (hideWhileRunning && running) return null;

  return (
    <ComposerPill
      icon="Archive"
      label="Archive"
      title="Archive this session"
      onPress={async () => {
        if (confirmBeforeArchive) {
          openPopover(ConfirmArchive);
          return;
        }
        await paseo.agents.ref(agentId).archive();
      }}
    />
  );
}
