# Hatua Demo Image Prompt Bank

Prompt bank for generating the demo media set (Jemadel Cuddles world). Nothing has been
generated yet — review these, edit freely, then we run them through Higgsfield.

## Files

| File | Contents |
|---|---|
| `00_STYLE_GUIDE.md` | Global photographic style, ethnicity direction, character consistency strategy, negative prompt, output specs |
| `S1_tower_story.md` | Hero story — Leo's block tower (4 story slides + 1 landscape hero crop) |
| `S2_garden_seedlings.md` | Garden watering scene (Leo + Zawadi) |
| `S3_circle_time.md` | Circle time storytelling scene |
| `S4_blocks_corner.md` | Construction corner (no faces) — story circle thumbnail |
| `S5_letter_tracing.md` | First letter tracing close-up — milestone photo |
| `S6_painting_table.md` | Creative painting scene (spare/capture inspiration) |
| `P_tier1_portraits.md` | Sarah Mwangi, Leo, Ms. Sarah, Mrs. Ndono |
| `P_tier2_portraits.md` | Maya, David, Fatuma, Amani, Zawadi, Imani, Amina, Josephine |
| `P_tier3_portraits.md` | Neema Joseph, Peter Mushi, Baraka (dashboard-only, optional) |
| `E_environments.md` | Jemadel Cuddles entrance + Sunflowers classroom wide shot |

## Non-negotiables baked into every prompt

1. **Every human — adult and child — is Black African (Tanzanian).** This is stated
   explicitly in each prompt, including background figures.
2. Children are always fully and modestly clothed, joyful, and in a supervised
   classroom/school context. Nothing ambiguous, ever.
3. No text, logos, or watermarks in-image.
4. Leo is a **locked recurring character** — his portrait (P2) is generated first and
   used as the character/face reference for S1 and S2.

## Generation order (matters for consistency)

1. P2 (Leo portrait) → becomes character reference
2. S1 slides + S2 (using Leo reference)
3. P3 (Ms. Sarah) → reference for S3 if she appears
4. Everything else in any order
