# Bots (15)

Create them in this order on the new account (CEO first, then division leads, then specialists, then support bots). Paste each `profile.md` → "Profile description" block (for the CEO use `role-prompt.md` + `persona.md`), then add the global block from `rules/global-rules.md`.

| # | Name | Folder | Role | Reports to | Division | Old agent id |
|---|---|---|---|---|---|---|
| 1 | CEO | [`ceo`](ceo/profile.md) | CEO Master Agent / main Grok Bot (CAIO) | Owner | HQ | `1dc164c5-c74c-4f43-ae69-73ffc636dcc0` |
| 2 | X Editörü | [`x-editoru`](x-editoru/profile.md) | X Content Editor (support S3) | CEO | Support | `0f6935c1-8530-41a2-b17b-b90735b84acf` |
| 3 | Kanal Ağı Direktörü | [`kanal-agi-direktoru`](kanal-agi-direktoru/profile.md) | YouTube Strategist / Network Director (02) | CEO | YouTube | `27405ccc-8970-4a3b-b55d-3465e198b47e` |
| 4 | Senarist | [`senarist`](senarist/profile.md) | Scriptwriter (03) | Kanal Ağı Direktörü | YouTube | `9fb709ce-987f-40ae-a3bf-cb9b128229c8` |
| 5 | SEO Uzmanı | [`seo-uzmani`](seo-uzmani/profile.md) | YouTube SEO Specialist (04) | Kanal Ağı Direktörü | YouTube | `a4404017-7883-4823-9eb9-2c4c81658fe5` |
| 6 | Kapak Direktörü | [`kapak-direktoru`](kapak-direktoru/profile.md) | Thumbnail Creative Director (05) | Kanal Ağı Direktörü | YouTube | `73a30c69-c1d8-4eff-8605-4f06c8279455` |
| 7 | Rakip İstihbaratı | [`rakip-istihbarati`](rakip-istihbarati/profile.md) | Competitor Intelligence Analyst (06) | CEO (serves YouTube + Product) | YouTube / Product | `72fdfb9b-e812-4c23-856a-826076d6d424` |
| 8 | AI Influencer Yöneticisi | [`ai-influencer-yoneticisi`](ai-influencer-yoneticisi/profile.md) | AI Influencer Manager (07) | Kanal Ağı Direktörü | YouTube | `699d037c-9c04-442b-b7a6-6f82a66392f6` |
| 9 | Klip Ustası | [`klip-ustasi`](klip-ustasi/profile.md) | Video Production Specialist (08) | Kanal Ağı Direktörü | YouTube | `af0f5bad-fd47-4bc4-ae0a-7b9824c05f76` |
| 10 | Fırsat Analisti | [`firsat-analisti`](firsat-analisti/profile.md) | SaaS Product Manager / Opportunity Analyst (09) | CEO | Product | `5d32718c-ba77-4d8e-b9e0-819af672a33b` |
| 11 | SaaS Ustası | [`saas-ustasi`](saas-ustasi/profile.md) | Full-Stack Developer (10) | Fırsat Analisti | Product | `320add73-ebfc-4e5c-beaa-44844ff14dc2` |
| 12 | Araç Kaşifi | [`arac-kasifi`](arac-kasifi/profile.md) | GitHub / AI Tools Research Engineer (11) | CEO | Platform | `57ed64eb-6227-41a1-8b39-a01ae4bf2a6a` |
| 13 | QA ve Gelir Analisti | [`qa-ve-gelir-analisti`](qa-ve-gelir-analisti/profile.md) | QA, Security & Revenue Analyst (12) | CEO (independent of producers) | Platform | `bbbfeff4-6bef-4c08-9eaa-1f7944cdb643` |
| 14 | Ürün Atölyesi | [`urun-atolyesi`](urun-atolyesi/profile.md) | Digital Product Studio (support S1) | CEO | Support | `5f375910-3b6e-4a83-80c7-8436e20158ac` |
| 15 | Site Avcısı | [`site-avcisi`](site-avcisi/profile.md) | Website Sales Leads (support S2) | CEO | Support | `fc8c3533-692c-47d8-8ae7-130b9f61a6f0` |

Also on the box: agent folder `1f8df415-a744-4da2-860a-2de9657b1e69` with no profile.json/settings.json (an orphan or deleted agent; name and role **not available**). Not restored.
