<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# Dataset sweep: days 0–14 and what precedes them

Gametes, the tract, fertilisation, cleavage, blastocyst, hatching, implantation.
Candidate list for mirroring; nothing was downloaded beyond API metadata.

## How this was produced

2026-11-29, one agent pass, about 60 tool calls. Repository APIs were queried
directly with curl and parsed with `python3 -I`: Zenodo
(`/api/records?q=…` and `/api/records/{id}`), BioStudies / BioImage Archive
(`/biostudies/api/v1/search`), EMPIAR, Figshare (`/v2/articles/search`), Dryad,
Europe PMC REST (`isOpenAccess`, `license`, `fullTextUrlList`), plus the local
`models/nih3d-index/index.csv`. Licence strings below are the API field value
verbatim (Zenodo `metadata.license.id`, Europe PMC `license`, etc.). Sizes are
the sum of `files[].size` returned by the API, in MB (10^6 bytes). Anything not
seen in an API response is marked UNVERIFIED. Prior negatives in
`atlas/docs/DATA-SOURCES.md` and `atlas/docs/verify/*.md` were read first; the
one pre-implantation record they mention (`S-BIAD915`, compaction mechanics)
was closed there on scope only, and is reopened here.

Marks: **OPEN** (CC0 / CC BY / CC BY-NC / NC-SA / NC-ND — mirrorable),
**TERMS** (downloadable, custom or no licence — local look only), **GATED**
(registration/request), **ABSENT** (looked, not found).

Age conventions: IVF time-lapse sets are timed in hours post-insemination
(hpi) or post-ICSI, i.e. post-fertilisation to within a few hours; stated per
record where the record states it.

## Finding blocks (appended in order of discovery)

### F1. Gomez et al. human embryo time-lapse video dataset — OPEN (NC-SA)

- Title: "Human embryo time-lapse video dataset"; Gomez T., Feyeux M.,
  Boulant J., Normand N., Paul-Gilloteaux P., David L., … (Nantes). 2022.
- DOI `10.5281/zenodo.7912264` (consolidated record). Earlier split records:
  `10.5281/zenodo.6383886` (Part 1, `access_right: restricted`, 0 files —
  description says links to parts 2 and 3 are in it), `10.5281/zenodo.6383918`
  (Part 2), `10.5281/zenodo.6388978` (Part 3).
- Licence (Zenodo API): `cc-by-nc-sa-4.0`, `access_right: open` (7912264,
  6383918, 6388978).
- Species: human. Modality: time-lapse incubator videos, one tar.gz per focal
  plane (F-45 … F45 plus F0 in `embryo_dataset.tar.gz`), i.e. a 7-plane focal
  stack over time. Annotations of morphokinetic phases per the companion paper
  (Gomez et al. 2022, *Data in Brief* — UNVERIFIED here, record description
  is one line).
- Time covered: fertilisation/pronuclei to blastocyst, ~0–5 days post-
  insemination (from the paper, UNVERIFIED in the record).
- Files: 10 files, 62 782.8 MB total; largest `embryo_dataset.tar.gz`
  12 147.5 MB; F-50 and F-75 are small (179.8 / 132.4 MB, in record 6383918).
- URL pattern: `https://zenodo.org/api/records/7912264/files/<name>/content`.
- Trained models: `10.5281/zenodo.5790904`, `cc-by-4.0`, 41 files, 3 143.0 MB.
- Why: the only large open human series of cleavage → blastocyst as actual
  images, with a focal stack that allows pseudo-3D; the reference for scene
  timing days 1–5. Start with the single-plane F0 file or F-75/F-50 subsets.
- Ethics: not stated on the Zenodo record.

### F2. HumanEmbryo2.0 — OPEN

- `10.5281/zenodo.14253170`, Presacan O., Dorobanțiu A., Sharma A.,
  Thambawita V., Stensen M.H., Iliceto M., … 2024. Licence `cc-by-4.0`, open.
- Human; still images of embryos at 2-cell, 4-cell, 8-cell, morula,
  blastocyst, "with annotations" (record text). 1 file `HumanEmbryo2.0.zip`,
  264.6 MB.
- URL: `https://zenodo.org/api/records/14253170/files/HumanEmbryo2.0.zip/content`
- Why: small, CC BY, stage-labelled images of every cleavage stage — the
  cheapest permissive reference for appearance days 1–5.
- Ethics: not stated on the record.

### F3. Zona pellucida segmentation, mouse and human oocytes — OPEN

- "Segmentation of oocyte zona pellucida in transmitted light images (mouse
  and human)", Letort G., Eichmuller A., Da Silva C., Nikalayevich E.,
  Crozet F., Sallé J., … 2022. `10.5281/zenodo.7152850`, `cc-by-4.0`, open.
  Supplement to `10.1242/jcs.260281` (Letort et al., *J Cell Sci*, Oocytor).
- Transmitted-light images + ground-truth ZP masks; mouse oocytes in meiosis
  I; human oocytes in meiosis I and "M-II oocytes just after fertilization".
- 2 files, 465.5 MB; largest `SegmentationZonaPellucida.zip` 465.3 MB.
- Why: measured human zona thickness/oocyte diameter from masks — the egg's
  size and shell for the fertilisation scene.

### F4. Human sperm flagellar beat (Saggiorato et al. 2017) — OPEN

- "Data for Human sperm steer with second harmonics of the flagellar beat",
  Saggiorato G., Alvarez L., Jikeli J.F., Kaupp U.B., Gompper G., Elgeti J.
  `10.5281/zenodo.884626`, `cc-by-4.0`, open. Supplement to
  `10.1038/s41467-017-01462-y` (*Nat Commun* 2017).
- Human; raw movies per experiment plus tracked flagellar curvature and
  trajectory (2D, near-surface); simulation `.xyz` of a steering sperm.
- 6 files, 24 738.9 MB; `collected_data.zip` 24 731.7 MB; the small files
  (`steer_with_phase.xyz.bz2` 3.1 MB, `movie.tbz2` 2.9 MB, scripts) are
  usable alone.
- Why: measured human beat waveform and steering — the 2D baseline under any
  3D beat model.

### F5. 3D flagellar beat dataset (Gong et al. 2021) — OPEN, species to check

- `10.5281/zenodo.4709820`, Gong An. `cc-by-4.0`, open. Supplement to
  "Reconstruction of the three-dimensional beat pattern underlying swimming
  behaviors of sperm" (Gong et al. 2021). 1 file `SpermFlagellaData.zip`,
  168.2 MB, plus Matlab curvature/torsion code.
- Species: not stated on the record; the paper is from the Kaupp/Alvarez
  group (sea-urchin *Arbacia* likely) — UNVERIFIED, see Europe PMC check
  below.
- Why: true 3D filament reconstructions (curvature + torsion) of a beating
  sperm flagellum.

### F6. VISEM and VISEM-Tracking (Oslo) — OPEN

- VISEM-Tracking: `10.5281/zenodo.7293726`, Thambawita V., Hicks S.A., …,
  2022; `cc-by-4.0`, open; 1 file `VISEM-Tracking.zip` 6 316.2 MB. Human
  semen wet-mount videos with bounding-box tracks (paper *Sci Data* 10, 2023).
- VISEM: `10.5281/zenodo.2640506`, Haugen T.B., Hicks S.A., …, 2019;
  `cc-by-nc-4.0`, open; 1 file `visem-dataset.zip` 35 214.8 MB; 85
  participants, videos + semen analysis + participant data.
- 2D microscopy of ejaculate, not tract; useful for density, speed
  distribution and the look of a sperm field. Ethics: per the papers
  (Norwegian REC approval — UNVERIFIED here).

### F7. Molè et al. 2025, "Modeling human embryo implantation in vitro" — OPEN paper PDF

- Zenodo `20022561`, DOI `10.1016/j.cell.2025.10.027`, `cc-by-4.0`, open; one
  PDF 48.9 MB. Human embryos and blastoids implanting into a 3-compartment
  endometrial model to day 14; scRNA-seq of the interface at day 14. Imaging
  data accession not on the record — UNVERIFIED.

### F8. Live light-sheet imaging of late human blastocysts (Niakan lab) — OPEN (CC0)

- BioImage Archive `S-BIAD2325`, "Live imaging of late-stage preimplantation
  human embryos reveals late-stage de novo mitotic errors", released
  2025-10-20. Licence field: `CC0`.
- Human; blastocysts "from 5 to 7 days post fertilisation"; light-sheet
  live imaging, mosaic H2B-mCherry nuclear label (mRNA electroporation), plus
  brightfield. 3 embryos, 2 views each for embryos 2 and 3.
- Files (FTP listing, 9 data files + 2 file lists): `Human_embryo1_H2Bmcherry.zip`
  111 G (largest), embryo2 views 28 G + 28 G, embryo3 views 22 G + 22 G,
  `Human_embryo_2_bright_field.zip` 6.6 G, `Human_embryo1_brightfield.zip`
  1.4 G, `Human_embryo1_H2Bmcherry_max.zip` 727 M,
  `Human_embryo3_Brightfield.zip` 156 M. Total ≈ 220 000 MB (sum of listed
  sizes, rounded as the listing rounds).
- URL pattern: `https://ftp.ebi.ac.uk/biostudies/fire/S-BIAD/325/S-BIAD2325/Files/<name>`
- Ethics (record): "approved by the UK Human Fertilisation and Embryology
  Authority (HFEA): research licence numbers R0162, R0397, R0401 and R0152 and
  independently reviewed by the Health Research Authority…"
- Why: real 3D+t human blastocyst with nuclei, day 5–7, CC0 — the best
  permissive source for the blastocyst geometry and the expanding cavity.
  Mirror the 727 MB max-projection and the 156 MB brightfield first.

### F9. Mechanics of human embryo compaction (Firmin et al., Maître lab) — OPEN

- BioImage Archive `S-BIAD915`, released 2023-12-22. Licence `CC BY 4.0`.
- Human preimplantation embryos (8-cell to compaction, ~day 3–4 post-
  fertilisation — stage from the paper, not the record); time-lapse during
  micropipette surface-tension mapping, confocal of immunostained embryos.
- 107 files; folders F1, F2 (EDTA, IF, ML7), F3, FS3, FS4. F1 single TIFFs
  149–288 MB; FS3 Imaris `.ims` 1.1–1.4 GB each. Total not summed (UNVERIFIED;
  tens of GB).
- URL: `https://ftp.ebi.ac.uk/biostudies/fire/S-BIAD/915/S-BIAD915/Files/<folder>/<file>`
- Ethics (record): "allowed by the Agence de la Biomédecine (ABM, approval
  number RE 17-011R)…". Previously closed in `repository-sweep.md` on scope
  only; in scope here.
- Why: confocal 3D stacks of compacting human 8–16-cell embryos — cell
  shapes and contact angles for the morula.

### F10. NODAL signalling in pre-implantation human development (Niakan lab) — OPEN (CC0)

- BioImage Archive `S-BIAD1398`, released 2024-11-11, `CC0`. Human
  blastocysts 5–7 dpf, confocal immunofluorescence (NANOG, SMAD2/3, pSMAD2,
  pSMAD1/5/9), plus inhibitor series. 82 files; sizes not listed in this
  pass (UNVERIFIED). HFEA licences R0162, R0397, R0401.
- Why: fixed 3D confocal stacks of whole human blastocysts with lineage
  markers (epiblast/hypoblast/TE) — lineage layout inside the day-6 sphere.

### F11. Zona pellucida in gamete fusion and polyspermy block (mouse) — OPEN

- BioImage Archive `S-BIAD2356`, Gourier C. et al., released 2025-10-23,
  `CC BY 4.0`. Mouse; real-time brightfield + confocal of inseminated
  oocytes, "tracking the behavior of over one hundred spermatozoa entering
  the perivitelline space". 282 files, sizes UNVERIFIED.
- Why: the only deposited time-resolved imagery found of sperm crossing the
  zona into the perivitelline space and fusing — mouse, label it so.

### F12. Oviductal motile cilia, region-specific roles (mouse) — OPEN (NC)

- BioImage Archive `S-BIAD2533`, Scully D.M., Xia T., Musina G.R.,
  McCow M.A., … released 2026-01-31, `CC BY-NC 4.0`. Mouse; light-sheet of
  whole-mount oviduct, confocal of sections and ciliated epithelium, and
  "Ovary/oviduct activity and egg/embryo movements" in live/explanted tissue.
  189 files, sizes UNVERIFIED.
- Why: whole-mount 3D oviduct with cilia plus egg/embryo transport movies —
  the tube as a stage.

### F13. Human fallopian tube cilia proteome, IHC (HPA) — OPEN

- BioImage Archive `S-BIAD1031`, released 2026-01-30, `CC BY 4.0`. Human
  tissue microarray IHC (fallopian tube, endometrium, cervix, ovary, testis,
  epididymis …), brightfield. 129 files. 2D only; texture reference for the
  human tubal epithelium.

### F14. Inverse blebs in mouse blastocyst formation — OPEN (CC0), mouse

- BioImage Archive `S-BIAD1193`, Maître lab, released 2024-06-14, `CC0`.
  Live light-sheet and spinning-disk of mouse preimplantation embryos during
  lumen formation. 5 216 files, sizes UNVERIFIED. Comparative layer for
  cavitation.

### F15. 3D-SpermFlagella — 3D+t human flagellum centrelines (Corkidi/Darszon group) — OPEN

- "3D-SpermFlagella: 3D+t human sperm flagellum centerline dataset",
  Hernández-Herrera P., Hernández H.O., Bribiesca-Sánchez J.A., Montoya F.,
  Díaz-Guerrero D.S., Darszon A., … (UNAM; Corkidi G. on the paper).
  `10.5281/zenodo.15299846`, Zenodo licence `cc-by-4.0`, open, 2026-01-30.
  Described by `10.1038/s41597-026-06876-2` (*Sci Data* 2026; the article
  itself is `cc by-nc-nd` per Europe PMC — the data record is CC BY).
- Human; 135 cells (49 non-capacitating, 86 capacitating), each tracked
  1–3.5 s; head + flagellum centreline coordinates per time point, in µm and
  voxels, 12 experiment-date subfolders. Derived from 3D-SpermVid (F16).
- 1 file `Sperm_flagellum_centerlines_3D.zip`, 117.4 MB.
  Supplementary videos: `10.5281/zenodo.18434653`, `cc-by-4.0`, 24 MP4s,
  87.9 MB total, largest 7.4 MB.
- URL: `https://zenodo.org/api/records/15299846/files/Sperm_flagellum_centerlines_3D.zip/content`
- Code: `github.com/paul-hernandez-herrera/LIVC_UNAM/tree/main/matlab_code/Sperm_tracing_3D_Release`.
- Why: **the** measured 3D beat of free-swimming human sperm, already reduced
  to centrelines — drop-in animation curves for the swimmer; replaces the
  retracted Gadêlha 2020 as WANTED.md asks. Small enough to mirror at once.

### F16. 3D-SpermVid — 3D+t multifocal image stacks of human sperm — OPEN

- "3D+t Multifocal Imaging Dataset of Human Sperm", Montoya F.,
  Bribiesca-Sánchez A., Hernández-Herrera P., … Corkidi G., *Sci Data* 2025,
  `10.1038/s41597-025-05177-4` (article `cc by-nc-nd`). Data in 12 Zenodo
  records titled "3D+t freely swimming human sperm incubated in
  (Non-)Capacitating Conditions (CC|NCC) <date>": 10944023, 11200343,
  11222052 (NCC); 11224072, 11237174, 11238009, 11238481, 11238630,
  11244698, 11248030, 11254480, 11264343 (CC). All 12: `cc-by-4.0`, open.
- 121 hyperstacks, 640×480 px, 29–45 focal planes over 20 ± 2 µm, 5 000–
  8 000 fps (paper text). Sum of the 12 records: 272 294.3 MB; largest file
  `Sperm-8-Cap_181030_Exp24.tif` 4 299.3 MB; each TIFF has a ~2.5 kB
  `_info.txt`.
- URL: `https://zenodo.org/api/records/<id>/files/<name>/content`
- Why: raw volumetric imagery behind F15; mirror one cell (≈1–4 GB) for
  look and texture, not the set. Ethics: in the paper, not on the records
  (UNVERIFIED).
- Companion papers: Corkidi et al. 2023 *J Cell Sci* "Human sperm rotate
  with a conserved direction during free swimming in four dimensions",
  `10.1242/jcs.261306`, `cc by`; Hernández et al. 2024 *Heliyon*
  `10.1016/j.heliyon.2024.e26645` (hyperactivated 3D beat descriptors),
  `cc by-nc`.

### F17. Human sperm flagellar kinematics vs viscosity (Li, 2026) — OPEN

- Figshare `10.6084/m9.figshare.32038089.v1`, Chao Li, 2026-04-16, licence
  `CC BY 4.0`. Source data for "Viscosity triggers a mechanochemical
  state-switch in human sperm motility" (*Sci Adv*). CNN-predicted 3D
  coordinates, Fourier-mode curvature/phase profiles, 1–36 mPa·s. 1 file
  `ScienceAdvance_Data.tar` 48.7 MB, `https://ndownloader.figshare.com/files/63801711`.
- Why: 3D beat in mucus-like viscosities — the cervix/tube medium.

### F18. Gong et al. 2021 3D beat (sea urchin) — species resolved

- F5's paper is `10.1140/epje/s10189-021-00076-z` (*Eur Phys J E* 2021,
  Gong, Rode, Gompper, Kaupp, Elgeti …), Europe PMC `cc by`. Species not
  re-read in this pass; the Kaupp group's 3D work is on sea urchin — keep
  F5 as comparative, UNVERIFIED species.
- Related Zenodo: `10.5281/zenodo.5052538` "Multifocal imaging for precise,
  label-free tracking of fast biological processes in 3D" (Hansen J.N.,
  Gong A., …), licence field `other-open`, 139.6 MB toolbox — terms need
  reading (TERMS until read).
- `10.5281/zenodo.6866984` Gallagher & Smith 2022 "Axonemal regulation by
  curvature explains sperm flagellar waveform modulation", `cc-by-4.0`,
  4 102.3 MB `arch.zip` (human sperm per the paper title's group — species
  UNVERIFIED on the record).

### F19. Sperm ultrastructure, cryo-ET (EMPIAR)

- `EMPIAR-11221` "CryoET tilt series of mouse sperm flagella after FIB-SEM
  milling", Chen Z., Greenan G.A., Shiozaki M., Liu Y., Skinner W.M., Zhao …,
  released 2023-02-01, `dataset_size` 194.0 GB. Mouse.
- `EMPIAR-10157` / `EMPIAR-10158` sea-urchin flagella (Lin & Nicastro 2018),
  13.8 GB (10158).
- Licence: EMPIAR entry JSON carries no licence field; EMPIAR's site policy
  is commonly cited as CC0 — UNVERIFIED in this pass. Raw tilt series, not
  meshes; structural models of the axoneme are better taken from the
  corresponding EMDB maps (not pursued here).
- No human-sperm cryo-ET entry surfaced via BioStudies search
  (`BioImages/search?query=sperm`, `…sperm tomography human`).

### F20. Virtual Human Embryo (VHE / DREM), Carnegie stages 1–9 — TERMS

- Host: Endowment for Human Development, `https://www.ehd.org/virtual-human-embryo/`;
  DREM serial-section images of Carnegie Collection embryos, NICHD
  R01 HD37811, NLM R01 LM007591, LSUHSC Computer Imaging Lab (about page).
  "EHD is proud to host the VHE Project and does so with permission."
- Stages reachable as pages with serial sections and labelled figures:
  1 (1 d), 2 (2–3 d), 3-1 (4 d), 3-2 (4–5 d), 4 (6 d), 5a-1 (7 d), 5a-2
  (8 d), 5b (9 d), 5c (12 d), 6 (13–17 d), 7, 8, 9 — ages as given by the
  index ("postfertilization age"). Stage 1 page: "0.1 to 0.15 mm in
  diameter and weighs approximately 0.004 mg"; stage 5a: "greatest diameter
  of the conceptus is less than 0.5 mm … embryonic disc is approximately
  0.1 mm". Note the inconsistency: index says stage 6 = 13–17 d, the stage 6
  page says "16 to 21 days".
- Terms, verbatim: footer "COPYRIGHT © 2001-2026 THE ENDOWMENT FOR HUMAN
  DEVELOPMENT, INC. ALL RIGHTS RESERVED. UNAUTHORIZED USE PROHIBITED.";
  `https://www.ehd.org/termsofuse.php`: "available for your noncommercial,
  personal use on an "as is, as available" basis and may be used for
  information purposes only."
- No bulk download, no file sizes. Local look and measurement only; the
  Hertig–Rock specimens (stages 2–5) are reachable here as section images.
  NIH's CC-BY re-release (`3DPX-016950…55`) covers only stages 12–23
  surfaces, already mirrored.

### F21. NIH 3D female reproductive organ meshes — OPEN (licence per local index)

- From `models/nih3d-index/index.csv` (licence column as indexed, not
  re-fetched): `3DPX-020964` "Fallopian Tube, Female, Left", `3DPX-020965`
  "… Right", `3DPX-020979`/`3DPX-020980` ovary L/R, `3DPX-020996`
  "Uterus, Female" — all `CC-BY`, formats jpg png stl wrl x3d, 5 files
  each. `3DPX-023523` "Uterus_SimLab_Students for Surgery_Hamburg", `CC-BY`.
  Sizes UNVERIFIED.
- Organ-scale only (no folds, cilia or lumen); usable as the outer stage
  for tube transport and implantation scenes.
- No embryo entry earlier than Carnegie stage 12 in the index (grep for
  blastocyst/zygote/oocyte/morula/implant/stage 1–9: none).

### F22. First mitotic division of human embryos (Currie et al., Warwick 2026) — GATED/EMPTY

- Figshare `10.82444/warw.33850444.v1`, "Data for The first mitotic division
  of human embryos is highly error prone", Currie C.E., Ford E., Benham
  Whyte L., Taylor D.M., Mihalas B.P., Erent M., … 2026-09-16, licence
  `CC BY 4.0`, but the API returns **0 files** (embargo or external link —
  UNVERIFIED). Live imaging of chromosome segregation in 1st and 2nd
  cleavage of human zygotes with cell-permeable DNA dyes.
- Why: the only deposit found that would show day 1–2 human zygote division
  live. Re-check the record; if empty, ask the authors.

### F23. Expert-annotated embryo image dataset with captions (Neu et al.) — OPEN

- Figshare `10.6084/m9.figshare.32024349.v6`, Neu N., Ebner T., Primus J.,
  Kovacic B., Zefferer R., Schenkenfelder B., 2026, `CC BY 4.0`. Human IVF
  embryo images with expert natural-language descriptions. 4 files,
  32.4 MB; `images.zip` 32.1 MB (`https://ndownloader.figshare.com/files/71606701`),
  `caption_gold.jsonl`, `caption_silver.jsonl`.
- Why: small, permissive; the captions are embryologists' visual vocabulary
  for each stage.

### F24. Larina lab (in-vivo oviduct OCT, mouse) — GATED

- Wang & Larina 2021, *Cell Rep*, "In vivo dynamic 3D imaging of oocytes
  and embryos in the mouse oviduct", `10.1016/j.celrep.2021.109382`,
  PMC8344084, Europe PMC licence `cc by-nc-nd`. Full-text XML not returned by
  Europe PMC REST in this pass; data statement unread (UNVERIFIED).
- 2025, *Biomed Opt Express* (Optica), "In vivo dynamic imaging reveals the
  oviduct as a leaky peristaltic pump in transporting a preimplantation
  embryo toward pregnancy", PMC12339303, licence URL
  `https://doi.org/10.1364/OA_License_v2#VOR-OA`. Data statement verbatim:
  "Data underlying the results presented in this paper are not publicly
  available at this time but may be obtained from the authors upon
  reasonable request." → GATED: email Irina V. Larina (Baylor College of
  Medicine).
- Only Larina-lab deposit found: `S-BIAD2533` (F12, CC BY-NC).
- Other Larina papers (no deposits found): Xia et al. 2023 *Optica* cilia
  metachronal waves in vivo (`10.1364/optica.499927`); Long et al. 2025
  *Lasers Surg Med* OCT cilia beat frequency in ex-vivo **human** fallopian
  tube (`10.1002/lsm.70049`); reviews Wang & Larina 2023 *Reproduction*
  (`10.1530/rep-22-0250`) and Umezu & Larina 2023 *Mol Reprod Dev*
  (`10.1002/mrd.23665`); Wang et al. 2015 cilia micro-tomography
  (S-EPMC4538602).

### F25. Domingo-Muelas / Skory (Plachta lab) human embryo live imaging — ABSENT as deposit

- Domingo-Muelas A., Skory R.M., Moverley A.A., … 2023, *Cell*,
  "Human embryo live imaging reveals nuclear DNA shedding during blastocyst
  expansion and biopsy", `10.1016/j.cell.2023.06.003`, PMC11170958
  (author manuscript, Europe PMC `isOpenAccess: N`, PDF render link present).
  Full-text XML unavailable via REST (151 chars). No Zenodo/BIA record found
  under the title or "human embryo nuclear DNA shedding".
- Skory R.M., Domingo-Muelas A., Declercq S., … 2026, *Dev Cell*,
  "Live imaging captures the events immediately following fertilization",
  `10.1016/j.devcel.2026.06.015`, not OA. Species unread (UNVERIFIED). No
  deposit found. Candidate for an author request (GATED by default).

### F1 addendum (from the *Data in Brief* paper, PMC9120221, `cc by`)

- Gomez T. et al. 2022, "A time-lapse embryo dataset for morphokinetic
  parameter prediction", *Data Brief*, `10.1016/j.dib.2022.108258`.
  "This dataset is composed of 704 videos, each recorded at 7 focal planes,
  accompanied by the annotations of 16 cellular events": pPB2, pPNa, pPNf,
  p2 … p9+, pM, pSB, pB, pEB, pHB — i.e. second polar body, pronuclear
  appearance/fading, each cleavage, morula, start of blastulation,
  blastocyst, expanded and **hatching** blastocyst, timed "in hours
  post-fertilization". Embryoscope, 635 nm LED, Hoffman contrast.
- Ethics (paper): local IRB (GNEDS) approval, CNIL registration 1760497,
  informed consent of patients.
- This is the human hatching time-lapse series WANTED.md asks for (pHB
  label), and the per-embryo event times give a measured distribution for
  every day 0–5 milestone.

### F26. Kromp et al. 2023 annotated human blastocyst dataset — OPEN

- Figshare `10.6084/m9.figshare.20123153.v3`, "A human blastocyst dataset
  including clinical annotations to benchmark deep learning architectures
  for in vitro fertilization", Kromp F., Wagner R., Balaban B., Cottin V.,
  Cuevas Saiz I., Dacho C., …, 2023-02-21, `CC BY 4.0`. Paper: *Sci Data*
  `10.1038/s41597-023-02182-3`, PMC10175281, `cc by`.
- Human; 2 344 blastocyst images (PNG) from 837 patients, Gardner grades
  (expansion, ICM, TE), silver/gold annotations, clinical outcome. Day 5.
- 1 file `Blastocyst_Dataset.zip` 624.2 MB, `https://ndownloader.figshare.com/files/39348899`.
- Ethics (paper): JKU Linz ethics committee Nr. 1238/2021, informed consent.
- Why: largest permissive set of day-5 blastocyst appearances with graded
  expansion — calibrates blastocyst size/texture variation.

### F27. Smaller leads

- IDR `idr0045-reichmann-zygotespindle` — mouse zygote, dual spindle
  assembly (Reichmann et al. 2018). Licence not read in this pass → TERMS
  until checked. No human embryo/oocyte/sperm project in the IDR project
  list (`/api/v0/m/projects/`, 500 entries scanned for
  embryo/blastocyst/oocyte/sperm).
- Zenodo `3624961` "Video 1", Vroomen L.G.P.H., Thampi John N., 2020,
  `cc-by-4.0`, 2 files 6.7 MB (largest MP4 5.8 MB); surfaced by query
  "uterine peristalsis", content not read — UNVERIFIED relevance.
- Zenodo `3890334` (Dryad `10.5061/dryad.wdbrv15kb`), Fitzpatrick J.,
  Willis C., … "Data from: Chemical signals from eggs facilitate cryptic
  female choice in humans", `cc-zero`, 2 files 0.1 MB — the follicular-fluid
  chemoattraction data (Fitzpatrick 2020) named in the research plan.
- Zenodo `5790904` Gomez trained models, `cc-by-4.0`, 3 143.0 MB.
- BioStudies `E-MTAB-13629` "In vitro modelling of the human embryo
  implantation niche" (Penfold, Rugg-Gunn, Molè) — sequencing for F7, not
  imaging; ArrayExpress records carry no licence field (pattern recorded in
  `repository-sweep.md`).

---

## Candidates, sorted by value for the atlas

Size = API sum in MB. "Start with" = smallest useful file.

| # | Candidate | Repository / id | Species | Days covered | Licence (as returned) | Mark | Total MB | Largest file / start with |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 3D-SpermFlagella, 3D+t flagellum centrelines, 135 cells (F15) | Zenodo 15299846 (+ videos 18434653) | human | pre-fertilisation | `cc-by-4.0` | OPEN | 117.4 (+87.9) | `Sperm_flagellum_centerlines_3D.zip` 117.4 |
| 2 | Live light-sheet human blastocysts, H2B nuclei (F8) | BIA S-BIAD2325 | human | 5–7 dpf | `CC0` | OPEN | ≈220 000 | 111 G; start `Human_embryo1_H2Bmcherry_max.zip` 727 M, `Human_embryo3_Brightfield.zip` 156 M |
| 3 | Gomez time-lapse, 704 embryos × 7 focal planes, 16 events incl. hatching (F1) | Zenodo 7912264 | human | 0–~6 d, hpf | `cc-by-nc-sa-4.0` | OPEN (NC-SA) | 62 782.8 | `embryo_dataset.tar.gz` 12 147.5; start F-75 132.4 (rec. 6383918) |
| 4 | Human compaction mechanics, confocal + time-lapse (F9) | BIA S-BIAD915 | human | ~3–4 dpf | `CC BY 4.0` | OPEN | UNVERIFIED (107 files, 149 MB–1.4 GB each) | `.ims` 1.4 G; TIFFs from 149 M |
| 5 | Human blastocyst lineage confocal, NODAL (F10) | BIA S-BIAD1398 | human | 5–7 dpf | `CC0` | OPEN | UNVERIFIED (82 files) | — |
| 6 | Sperm entry into perivitelline space, fusion, polyspermy block (F11) | BIA S-BIAD2356 | mouse | fertilisation | `CC BY 4.0` | OPEN | UNVERIFIED (282 files) | — |
| 7 | Zona pellucida segmentation, oocytes + just-fertilised MII (F3) | Zenodo 7152850 | human + mouse | oocyte, ~0 d | `cc-by-4.0` | OPEN | 465.5 | `SegmentationZonaPellucida.zip` 465.3 |
| 8 | Kromp blastocyst images + Gardner grades, 2 344 (F26) | Figshare 20123153 | human | 5 d | `CC BY 4.0` | OPEN | 624.2 | `Blastocyst_Dataset.zip` 624.2 |
| 9 | HumanEmbryo2.0, 2-cell → blastocyst annotated (F2) | Zenodo 14253170 | human | 1–5 d | `cc-by-4.0` | OPEN | 264.6 | `HumanEmbryo2.0.zip` 264.6 |
| 10 | Oviduct cilia, whole-mount light-sheet, egg/embryo transport (F12) | BIA S-BIAD2533 | mouse | 0–3 d (tube) | `CC BY-NC 4.0` | OPEN (NC) | UNVERIFIED (189 files) | — |
| 11 | 3D-SpermVid multifocal 3D+t stacks, 121 sequences (F16) | Zenodo, 12 records (10944023 …) | human | pre-fertilisation | `cc-by-4.0` ×12 | OPEN | 272 294.3 | 4 299.3 per TIFF |
| 12 | Human sperm 3D beat vs viscosity (F17) | Figshare 32038089 | human | pre-fertilisation | `CC BY 4.0` | OPEN | 48.7 | `ScienceAdvance_Data.tar` 48.7 |
| 13 | Saggiorato human sperm steering, movies + curvature (F4) | Zenodo 884626 | human | pre-fertilisation | `cc-by-4.0` | OPEN | 24 738.9 | `collected_data.zip` 24 731.7; start `steer_with_phase.xyz.bz2` 3.1 |
| 14 | VISEM-Tracking (F6) | Zenodo 7293726 | human | ejaculate | `cc-by-4.0` | OPEN | 6 316.2 | single zip 6 316.2 |
| 15 | VISEM, 85 participants (F6) | Zenodo 2640506 | human | ejaculate | `cc-by-nc-4.0` | OPEN (NC) | 35 214.8 | single zip 35 214.8 |
| 16 | NIH 3D fallopian tube L/R, ovary L/R, uterus meshes (F21) | NIH 3D 3DPX-020964/5, -020979/80, -020996 | human | stage | `CC-BY` (local index) | OPEN | UNVERIFIED | — |
| 17 | Fallopian tube cilia IHC, HPA (F13) | BIA S-BIAD1031 | human | stage | `CC BY 4.0` | OPEN | UNVERIFIED (129 files) | — |
| 18 | Expert-annotated embryo images + captions (F23) | Figshare 32024349 | human | 1–5 d | `CC BY 4.0` | OPEN | 32.4 | `images.zip` 32.1 |
| 19 | Inverse blebs, mouse blastocyst lumen (F14) | BIA S-BIAD1193 | mouse | E3–E3.5 | `CC0` | OPEN | UNVERIFIED (5 216 files) | — |
| 20 | Gong 3D flagellar beat (F5) | Zenodo 4709820 | UNVERIFIED (likely sea urchin) | — | `cc-by-4.0` | OPEN | 168.2 | `SpermFlagellaData.zip` 168.2 |
| 21 | Gallagher & Smith axonemal curvature (F18) | Zenodo 6866984 | UNVERIFIED | — | `cc-by-4.0` | OPEN | 4 102.3 | `arch.zip` 4 102.3 |
| 22 | Gomez trained models (F27) | Zenodo 5790904 | — | — | `cc-by-4.0` | OPEN | 3 143.0 | 198.1 |
| 23 | Fitzpatrick egg chemoattractant data (F27) | Zenodo 3890334 / Dryad | human | pre-fertilisation | `cc-zero` | OPEN | 0.1 | xlsx |
| 24 | "Video 1", uterine peristalsis query hit (F27) | Zenodo 3624961 | UNVERIFIED | — | `cc-by-4.0` | OPEN | 6.7 | MP4 5.8 |
| 25 | Virtual Human Embryo / DREM serial sections, stages 1–9 (F20) | ehd.org | human | 1–25 d | "ALL RIGHTS RESERVED. UNAUTHORIZED USE PROHIBITED." | TERMS | — | — |
| 26 | Mouse sperm flagella cryo-ET, FIB-milled (F19) | EMPIAR-11221 | mouse | — | not stated in entry JSON | TERMS | 194 000 (`dataset_size` 194.0 GB) | — |
| 27 | Sea-urchin flagella cryo-ET (F19) | EMPIAR-10157 / 10158 | sea urchin | — | not stated in entry JSON | TERMS | 13 800 (10158) | — |
| 28 | Multifocal imaging toolbox (F18) | Zenodo 5052538 | — | — | `other-open` | TERMS | 139.6 | zip 139.6 |
| 29 | Mouse zygote dual spindle (F27) | IDR idr0045 | mouse | 0–1 d | not read | TERMS | UNVERIFIED | — |
| 30 | First mitotic division of human embryos, live (F22) | Figshare 33850444 | human | 1–2 d | `CC BY 4.0`, 0 files | GATED | 0 | — |
| 31 | Larina 2025 in-vivo oviduct OCT, embryo transport (F24) | on request | mouse | 0–4 d | "not publicly available … upon reasonable request" | GATED | — | — |
| 32 | Skory et al. 2026 / Domingo-Muelas 2023 human embryo live imaging (F25) | no deposit found | human (2023); 2026 UNVERIFIED | 0–6 d | — | GATED (author request) | — | — |

Counts: OPEN 24, TERMS 5, GATED 3; ABSENT entries are in the list below (14).

## Open-access papers (and the closed ones the plan names)

Licence = Europe PMC `license` field; "OA" = `isOpenAccess`. PDF URL only
where the API returned one.

| Paper | DOI | OA / licence | PDF |
| --- | --- | --- | --- |
| Istanbul consensus update 2025 (ESHRE/ALPHA), *Hum Reprod* — Table 1 timings | 10.1093/humrep/deaf021 | Y / `cc by-nc` | https://europepmc.org/articles/PMC12127515?pdf=render |
| Istanbul consensus workshop 2011, *Hum Reprod* | 10.1093/humrep/der037 | N / none (free PDF link returned) | https://academic.oup.com/humrep/article-pdf/26/6/1270/9543944/der037.pdf |
| Gomez et al. 2022, time-lapse embryo dataset, *Data Brief* | 10.1016/j.dib.2022.108258 | Y / `cc by` | https://europepmc.org/articles/PMC9120221?pdf=render |
| Kromp et al. 2023, human blastocyst dataset, *Sci Data* | 10.1038/s41597-023-02182-3 | Y / `cc by` | https://europepmc.org/articles/PMC10175281?pdf=render |
| Corkidi et al. 2023, human sperm rotate in 4D, *J Cell Sci* | 10.1242/jcs.261306 | Y / `cc by` | https://journals.biologists.com/jcs/article-pdf/136/22/jcs261306/3258726/jcs261306.pdf |
| Montoya et al. 2025, 3D+t multifocal human sperm, *Sci Data* | 10.1038/s41597-025-05177-4 | Y / `cc by-nc-nd` | https://europepmc.org/articles/PMC12086213?pdf=render |
| Hernández-Herrera et al. 2026, 3D+t flagellum centreline dataset, *Sci Data* | 10.1038/s41597-026-06876-2 | Y / `cc by-nc-nd` | https://europepmc.org/articles/PMC13039792?pdf=render |
| Hernández et al. 2024, hyperactivated 3D beat descriptors, *Heliyon* | 10.1016/j.heliyon.2024.e26645 | Y / `cc by-nc` | https://europepmc.org/articles/PMC10912238?pdf=render |
| Gong et al. 2021, 3D beat reconstruction, *Eur Phys J E* | 10.1140/epje/s10189-021-00076-z | Y / `cc by` | https://europepmc.org/articles/PMC8249298?pdf=render |
| Eisenbach 2025, sperm navigation in humans, *Commun Biol* | 10.1038/s42003-025-08358-4 | Y / `cc by-nc-nd` | https://europepmc.org/articles/PMC12166083?pdf=render |
| Pérez-Cerezales, Boryshpolets, Eisenbach 2015, behavioural mechanisms of sperm guidance, *Asian J Androl* | 10.4103/1008-682x.154308 | Y / `cc by-nc-sa` | https://europepmc.org/articles/PMC4492055?pdf=render |
| Bahat & Eisenbach 2006, sperm thermotaxis, *Mol Cell Endocrinol* | 10.1016/j.mce.2006.03.027 | Zenodo 995804 `other-open`, 0.3 MB | https://zenodo.org/api/records/995804/files/article.pdf/content |
| Wang & Larina 2021, in-vivo 3D imaging of oocytes/embryos in mouse oviduct, *Cell Rep* | 10.1016/j.celrep.2021.109382 | Y / `cc by-nc-nd` | https://europepmc.org/articles/PMC8344084?pdf=render |
| Larina lab 2025, oviduct as leaky peristaltic pump, *Biomed Opt Express* | PMC12339303 (DOI not captured) | Optica OA licence v2 | europepmc PMC12339303 (render URL not captured — UNVERIFIED) |
| Wang & Larina 2023, gametes and embryos in the oviduct, *Reproduction* | 10.1530/rep-22-0250 | N (author MS) | https://europepmc.org/articles/PMC9827618?pdf=render |
| Scully et al. 2025, oviductal motile cilia, *Biol Reprod* | 10.1093/biolre/ioaf005 | N (author MS) | https://europepmc.org/articles/PMC11996758?pdf=render |
| Molè et al. 2025, modelling human implantation in vitro, *Cell* | 10.1016/j.cell.2025.10.027 | Zenodo 20022561 `cc-by-4.0`, 48.9 MB | https://zenodo.org/api/records/20022561/files/Modeling%20human.pdf/content |
| Shahbazi et al. 2016, human embryo self-organisation (to day 13), *Nat Cell Biol* | 10.1038/ncb3347 | Y / none (author MS) | https://europepmc.org/articles/PMC5049689?pdf=render |
| Domingo-Muelas et al. 2023, human embryo live imaging, *Cell* | 10.1016/j.cell.2023.06.003 | N (author MS) | https://europepmc.org/articles/PMC11170958?pdf=render |
| Bianchi et al. 2014, JUNO, *Nature* | 10.1038/nature13203 | Y / none (author MS) | https://europepmc.org/articles/PMC3998876?pdf=render |
| Chung, Miki et al. 2017, CatSperζ, *eLife* | 10.7554/elife.23082 | Y / `cc by` | https://europepmc.org/articles/PMC5362262?pdf=render |
| Coticchio et al. 2025, delays in final stages of fertilisation, *J Assist Reprod Genet* | 10.1007/s10815-024-03330-3 | N (author MS) | https://europepmc.org/articles/PMC11806123?pdf=render |
| ESHRE good practice in the IVF lab 2026, *Hum Reprod* | 10.1093/humrep/deag096 | Y / `cc by-nc` | https://europepmc.org/articles/PMC13429877?pdf=render |
| Uterine peristalsis propagation through the cycle, *RBMO* 2026 | 10.1016/j.rbmo.2025.105282 | Zenodo 23596659 `cc-by-4.0`, 1.7 MB | via Zenodo record 23596659 (file URL not captured) |
| **Closed** — Nir 2002, "The fertilization dance", *J Theor Biol* 214 | 10.1006/jtbi.2001.2464 | N | none — library/ILL |
| **Closed** — Wilcox et al. 1988, early loss, *NEJM* | 10.1056/nejm198807283190401 | N | none |
| **Closed** — Wilcox, Baird, Weinberg 1999, time of implantation, *NEJM* | 10.1056/nejm199906103402304 | N | none |
| **Closed** — Williams et al. 1993, sperm numbers in the human tube, *Hum Reprod* | 10.1093/oxfordjournals.humrep.a137975 | N | none |
| **Closed** — Suarez & Pacey 2006, *Hum Reprod Update* | 10.1093/humupd/dmi047 | N | none returned |
| **Closed** — Kunz et al. 2007, oxytocin and directed sperm transport, *RBMO* | 10.1016/s1472-6483(10)60761-4 | N | none |
| **Closed** — Leyendecker et al. 2004, uterine peristalsis, *Ann NY Acad Sci* | 10.1196/annals.1335.036 | N | none |
| **Closed** — Deglincerti et al. 2016, *Nature* | 10.1038/nature17948 | N | none |
| **Closed** — Hertig & Rock 1973, *Gynecol Invest*; Hertig 1989, *JAMA* | 10.1159/000301716; 10.1001/jama.1989.03420030108040 | N | none |

## Looked for and not found (ABSENT)

1. **Human cumulus–oocyte complex size at ovulation** — Europe PMC
   `(human cumulus oocyte complex) AND (diameter OR size OR volume) AND
   ovulation`: only IVF biomarker papers. No measured human COC volume
   dataset. Zenodo "cumulus oocyte complex": none relevant.
2. **Sperm numbers at the human ampulla beyond Williams 1993** — no dataset;
   Williams 1993 itself closed-access.
3. **Hertig & Rock 1959 loss-rate paper** — not returned by Europe PMC
   `AUTH:"Hertig AT" AND TITLE:"ova"` (got 1964, 1973, 1989).
4. **Human sperm cryo-ET / SBF-SEM volumes** — BioImage/EMPIAR via
   BioStudies (`sperm`, `sperm tomography human`): mouse and sea urchin only.
5. **Human in-vivo tube imaging of any kind** — none; Larina work is mouse,
   and its 2025 data are on request.
6. **Imaging deposits for Deglincerti 2016 / Shahbazi 2016** — none found
   on Zenodo/BIA; Shahbazi full text scanned for Zenodo/BioImage/IDR/
   "deposited": no hit.
7. **Domingo-Muelas 2023 / Skory 2026 imaging deposits** — none on Zenodo
   or BIA under title/keyword queries.
8. **Digital 3D reconstructions of Carnegie stages 1–6** — Zenodo
   `"Carnegie stage 5" OR "Carnegie stage 6" OR "Carnegie stage 4"`: total 0;
   NIH 3D index: nothing before stage 12; only VHE section images (TERMS).
9. **Implantation-site 3D reconstructions (human, days 7–14)** — none
   beyond VHE stages 5a–6 sections; transcriptomic CS6 (GSA-Human
   `HRA008193`, controlled) is already recorded as closed in
   `spatial-transcriptomics-survey.md`.
10. **Gomez Part 1** — `10.5281/zenodo.6383886` `access_right: restricted`,
    0 files (superseded by 7912264).
11. **Figshare "oviduct optical coherence tomography"** — 0 results.
12. **IDR human early-embryo, oocyte or sperm projects** — none in the
    500-project list.
13. **Mendeley Data** — the search API (`/api/research-data/search`)
    returned unrelated records for "human embryo time-lapse"; not usable
    for discovery in this pass. Kaggle and GitHub were not queried.
14. **Uterine peristalsis / sperm-transport imaging (Kunz, Leyendecker,
    Zervomanolakis)** — no deposits; papers closed.

Not searched in this pass (budget): calcium-oscillation and zinc-spark
recordings, holographic sperm tracking outside the Corkidi group, Harvard
Dataverse, OSF, Kaggle/GitHub time-lapse mirrors, human endometrium 3D
gland volumes (S-BIAD190, S-BIAD1182 surfaced by name only, licences unread).
