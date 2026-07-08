# Demo Media — Naming Convention

`packages/demo-data/assets/` is the **canonical store** for all demo media. The naming
scheme deliberately mirrors the production Supabase Storage layout so nothing needs
renaming when we go live:

```
avatars/{entity-id}.png              one file per person; entity-id = the id in
                                     demo-data/src/schools.ts (and later the DB row id)
child-objects/{object-id}/cover.png  content media grouped by the child_objects row
child-objects/{object-id}/slide-NN.png   story slides, 1-indexed, zero-padded
schools/{school-id}/{name}.png       school-level imagery (entrance, classroom…)
```

Rules:

1. **File names are entity ids, never descriptions.** `jemadel-child-leo.png`, not
   `leo_smiling.png`. Trackability = grep the id and find data + media together.
2. **One directory per child-object.** A story with 4 slides is one object id with
   slide-01..04 plus a cover — exactly how a `child_objects` row will reference its
   media in a storage bucket (`{school_id}/{object_id}/{file}`).
3. `registry.json` records provenance for every file (generation model + Higgsfield
   job id) so any asset can be traced or re-generated.

## Consumption

- **Mobile apps** bundle the assets via `@hatua/mobile-ui`'s `demo-media.ts`
  (a static `require()` map keyed by the same paths). Call `demoMedia("avatars/…")`.
- **Dashboard web** serves a synced copy from `apps/dashboard-web/public/demo-media/`
  (sync with `scripts/sync-demo-media.sh`) and builds URLs as `/demo-media/{key}.png`.

When production arrives, `demoMedia(key)` / `demoMediaUrl(key)` get replaced by a
storage-URL resolver with the same keys — no screen code changes.
