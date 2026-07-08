// Demo media resolver — bundles the canonical @hatua/demo-data assets into the
// mobile apps. Keys mirror the future Supabase Storage layout (see demo-data/ASSETS.md),
// so swapping this for a storage-URL resolver later changes no screen code.

import type { ImageSourcePropType } from "react-native";

const MEDIA: Record<string, ImageSourcePropType> = {
  // ── Avatars (entity ids from @hatua/demo-data schools.ts) ──
  "avatars/jemadel-guardian-sarah-mwangi": require("../../demo-data/assets/avatars/jemadel-guardian-sarah-mwangi.png"),
  "avatars/jemadel-guardian-david": require("../../demo-data/assets/avatars/jemadel-guardian-david.png"),
  "avatars/jemadel-guardian-fatuma": require("../../demo-data/assets/avatars/jemadel-guardian-fatuma.png"),
  "avatars/jemadel-guardian-amina": require("../../demo-data/assets/avatars/jemadel-guardian-amina.png"),
  "avatars/jemadel-guardian-josephine": require("../../demo-data/assets/avatars/jemadel-guardian-josephine.png"),
  "avatars/jemadel-child-leo": require("../../demo-data/assets/avatars/jemadel-child-leo.png"),
  "avatars/jemadel-child-maya": require("../../demo-data/assets/avatars/jemadel-child-maya.png"),
  "avatars/jemadel-child-amani": require("../../demo-data/assets/avatars/jemadel-child-amani.png"),
  "avatars/jemadel-child-zawadi": require("../../demo-data/assets/avatars/jemadel-child-zawadi.png"),
  "avatars/jemadel-child-imani": require("../../demo-data/assets/avatars/jemadel-child-imani.png"),
  "avatars/jemadel-child-baraka": require("../../demo-data/assets/avatars/jemadel-child-baraka.png"),
  "avatars/jemadel-staff-sarah": require("../../demo-data/assets/avatars/jemadel-staff-sarah.png"),
  "avatars/jemadel-staff-beatrice": require("../../demo-data/assets/avatars/jemadel-staff-beatrice.png"),
  "avatars/jemadel-staff-neema": require("../../demo-data/assets/avatars/jemadel-staff-neema.png"),
  "avatars/jemadel-staff-peter": require("../../demo-data/assets/avatars/jemadel-staff-peter.png"),
  // ── Child objects ──
  "child-objects/jemadel-obj-leo-tower/cover": require("../../demo-data/assets/child-objects/jemadel-obj-leo-tower/cover.png"),
  "child-objects/jemadel-obj-leo-tower/slide-01": require("../../demo-data/assets/child-objects/jemadel-obj-leo-tower/slide-01.png"),
  "child-objects/jemadel-obj-leo-tower/slide-02": require("../../demo-data/assets/child-objects/jemadel-obj-leo-tower/slide-02.png"),
  "child-objects/jemadel-obj-leo-tower/slide-03": require("../../demo-data/assets/child-objects/jemadel-obj-leo-tower/slide-03.png"),
  "child-objects/jemadel-obj-leo-tower/slide-04": require("../../demo-data/assets/child-objects/jemadel-obj-leo-tower/slide-04.png"),
  "child-objects/jemadel-obj-leo-garden/cover": require("../../demo-data/assets/child-objects/jemadel-obj-leo-garden/cover.png"),
  "child-objects/jemadel-obj-circle-time/cover": require("../../demo-data/assets/child-objects/jemadel-obj-circle-time/cover.png"),
  "child-objects/jemadel-obj-blocks-corner/cover": require("../../demo-data/assets/child-objects/jemadel-obj-blocks-corner/cover.png"),
  "child-objects/jemadel-obj-letter-tracing/cover": require("../../demo-data/assets/child-objects/jemadel-obj-letter-tracing/cover.png"),
  "child-objects/jemadel-obj-amani-painting/cover": require("../../demo-data/assets/child-objects/jemadel-obj-amani-painting/cover.png"),
  // ── School ──
  "schools/school-jemadel/entrance": require("../../demo-data/assets/schools/school-jemadel/entrance.png"),
  "schools/school-jemadel/classroom": require("../../demo-data/assets/schools/school-jemadel/classroom.png")
};

export function demoMedia(key: string | undefined): ImageSourcePropType | undefined {
  if (!key) return undefined;
  return MEDIA[key];
}
