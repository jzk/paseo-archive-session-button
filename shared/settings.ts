import { defineSettings } from "@getpaseo/plugin";
import { z } from "zod";

export const preferences = defineSettings({
  id: "archive",
  scope: "device",
  version: 1,
  schema: z.object({
    confirmBeforeArchive: z.boolean().default(false),
    hideWhileRunning: z.boolean().default(false),
  }),
});
