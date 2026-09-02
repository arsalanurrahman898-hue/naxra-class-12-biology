# NAXRA Visual Notes Production System

## Non-negotiable split

Luna generates **unlabelled diagram assets only**. NAXRA renders all titles, labels, arrows, equations, NCERT wording, highlights, question links and explanations as selectable HTML. This prevents distorted spellings, missing labels and false scientific claims inside an image. If a handwritten look is wanted, NAXRA applies a handwriting font or SVG-text layer to this verified text; the image model must never draw the handwriting itself.

Each NCERT page has one paired digital-notes page. It contains:

1. **Page promise** — a one-line answer to “what will I understand after this page?”
2. **Verified text layer** — every examinable NCERT claim from that source page, rewritten in short child-readable language without adding out-of-syllabus claims.
3. **One hero visual** — an unlabelled Luna asset with NAXRA HTML labels and directional arrows overlaid.
4. **Mechanism strip** — only when the page describes a process; 3–6 numbered steps, never a decorative animation.
5. **Compare / trap card** — contrast pairs, exceptions, common confusions and numbers worth remembering.
6. **PYQ map** — verified printed PYQs attached only to their mapped source page.
7. **Practice bridge** — Level 1, Level 2 and Level 3 are generated from the page bank, not printed in the artwork.

## Image direction for Luna

- Use clean, premium **2D scientific illustration with subtle 2.5D depth**, not a 3D blob, cartoon, medical photograph or generic AI art.
- Background: transparent or warm off-white. Subject centered with generous empty margins for later HTML labels.
- Palette: sea-green, teal, navy, amber and muted coral; light enough for long study sessions.
- Lighting: soft directional shading, realistic texture only where biologically useful.
- No text, numbers, arrows, letters, labels, watermark, logo, UI, title, border or handwritten writing inside the generated image.
- Preserve correct anatomical orientation, scale relationships and countable structures.
- Output: transparent PNG, 2048 px on the long side, landscape 4:3 unless a tall cross-section is essential.

## Global negative prompt

`No text, no labels, no letters, no numbers, no watermark, no logo, no UI, no collage, no duplicated anatomy, no extra organs, no random cells, no glossy AI blob, no distorted proportions, no photorealistic human body, no gore, no dark background.`

## Chapter visual kits

| Chapter | Required reusable visual assets |
|---|---|
| Sexual Reproduction in Flowering Plants | flower longitudinal section, anther/microsporangium cross-section, pollen wall macro view, ovule/embryo-sac cutaway, pollination path, double-fertilisation sequence, seed/embryo development |
| Human Reproduction | male tract cutaway, female tract cutaway, gametogenesis cell lineage, menstrual-cycle four-panel timeline, fertilisation-to-implantation journey, placenta/foetal-maternal interface |
| Reproductive Health | contraception mechanism comparison, ART process map, sexually transmitted infection pathway, population-health intervention map |
| Principles of Inheritance and Variation | Mendel cross board, chromosome/allele visual, pedigree scaffold, meiosis-recombination map, mutation-class comparison |
| Molecular Basis of Inheritance | DNA double helix cutaway, replication fork, transcription complex, translation/ribosome sequence, lac operon control board, DNA fingerprint lane anatomy |
| Evolution | early-earth chemistry scene, natural-selection population sequence, homologous/analogous structure comparison, Hardy-Weinberg allele pool, adaptive radiation tree |
| Human Health and Disease | immune-response layers, pathogen transmission routes, malaria/typhoid life-cycle map, HIV target-cell interaction, cancer progression control diagram, drug-abuse synapse |
| Microbes in Human Welfare | fermentation vessel, sewage-treatment flow, biogas plant cutaway, biofertiliser root-zone interaction, microbe-product comparison board |
| Biotechnology: Principles and Processes | restriction enzyme cut, vector plasmid map, PCR cycle, cloning workflow, bioreactor cutaway, downstream-processing flow |
| Biotechnology and its Applications | insulin-production pathway, gene-therapy cell workflow, Bt-crop insect interaction, RNAi silencing flow, GM crop risk-benefit board |
| Organisms and Populations | habitat-niche cross-section, population-growth curves, age-pyramid comparison, predator-prey interaction, mutualism/parasitism grid |
| Ecosystem | trophic-level landscape, energy-pyramid layers, decomposition sequence, nutrient cycle map, ecological succession timeline |
| Biodiversity and Conservation | species-richness map, latitudinal-gradient landscape, extinction-driver wheel, in-situ/ex-situ comparison, hotspot and conservation network |

## Master Luna prompt

`Create one accurate NCERT Class 12 Biology educational diagram asset for [TOPIC]. Use premium 2D scientific textbook illustration with restrained 2.5D depth, soft directional shading, anatomically correct proportions, and a clean transparent or warm off-white background. Compose the subject centrally with 25 percent clear margin around it for later HTML labels. Use sea-green, teal, navy, amber and muted coral. Show only the biological structures required for [CONCEPT]. Do not include any words, labels, arrows, letters, numbers, title, watermark, logo, UI, border, decorative icons or irrelevant anatomy. Output a crisp landscape 4:3 transparent PNG, 2048 px on the long side. [GLOBAL NEGATIVE PROMPT]`

## Notes acceptance gate

An image is rejected if it contains text, ambiguous orientation, duplicated or extra structures, incorrect count/sequence, unlabelled visual ambiguity, dark/glossy AI styling, or cannot leave enough negative space for HTML labels. Every accepted asset is linked to a chapter, source page range, concept, version and reviewer.
