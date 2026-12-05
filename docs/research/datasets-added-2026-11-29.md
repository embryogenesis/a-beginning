<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# Datasets and studies added, 2026-11-29

What the dataset sweep of this date found, what was mirrored, what was fetched
for local study only, and what was left. The two search reports are
`dataset-sweep-days-0-14.md` and `dataset-sweep-mother-placenta-birth.md`;
the record of the closed collections is `models/_local/closed/SOURCES.md`.
Licences below are as returned by each repository's API on this date unless
stated; the mirror tool re-checks them before every download.

## 1. Mirrored (`models/<name>/`, entries in `atlas/tools/mirror/manifest.ts`)

| mirror | what it is | span | licence | size |
| --- | --- | --- | --- | --- |
| `sperm3d-2026-flagella-centerlines` | the tail of 135 free-swimming human sperm as 3D curves over time, plus 24 sample films | sperm, in a dish | CC BY 4.0 | 205 MB |
| `li-2026-sperm-viscosity-kinematics` | how the human sperm beat changes as the fluid thickens (1–36 mPa·s) | sperm, in a chamber | CC BY 4.0 | 49 MB |
| `letort-2022-zona-pellucida-segmentation` | living mouse and human eggs with the zona outlined, some human eggs just after fertilisation | egg, day 0 | CC BY 4.0 | 466 MB |
| `presacan-2024-humanembryo2` | labelled pictures of human embryos, two cells to blastocyst | days 1–5, in a dish | CC BY 4.0 | 265 MB |
| `hra-2022-reproductive-reference-organs` | uterus, both tubes, both ovaries, female and male pelvis, term placenta, breasts, prostate as surfaces | adult | CC BY 4.0 | 233 MB |
| `louwagie-2020-term-uterus-cervix-models` | uterus and cervix of five women at 38–39 weeks, from MRI | term, before labour | CC BY-NC-SA 4.0 | 9 MB |
| `barapatre-2025-placental-cotyledon-microct` | one lobe of a delivered placenta at 50 µm, and its villous tree as a surface | term placenta | CC0 1.0 | 1.8 GB |
| `uus-2024-lowfield-fetal-atlases` | a fetal trunk and a fetal brain template for every week, with organ labels and growth centiles | weeks 22–38 (from last period) | CC0 1.0 | 136 MB |
| `crl-2025-fetal-brain-atlas` | fetal brain, weekly, 124 regions | weeks 21–37 (from last period) | CC BY 4.0 | 34 MB |
| `nih3d-fetal-skull-female-pelvis` | fetal skull base (about 28 weeks) and occipital bone (26 weeks); two adult female pelvis bone sets | fetal skull; adult pelvis | CC BY-NC-SA 4.0 | 97 MB |

Each mirror's own `README.md` carries the cautions that matter for use. The
ones the timeline must not forget:

- every sperm, egg and early-embryo dataset is **in a dish**; none shows the
  tube;
- the uterus, tubes and ovaries are those of a **59-year-old woman** (Visible
  Human Female) and are not gravid; the placenta and breasts in that set are
  sculpted, not scanned;
- the term uteri are **before labour**, lying down;
- the fetal skull model has **no vault**: it does not show sutures,
  fontanelles or moulding;
- both pelvis sets and the occipital bone state **enlargement factors** (125 %,
  130 %, 2×) that have to be measured before any size is used.

## 2. Fetched for local study only (`models/_local/`, never published)

| where | what | terms | size |
| --- | --- | --- | --- |
| `closed/` — Virtual Human Embryo (LSU / EHD) | section images of Carnegie stages 4, 5a, 5b, 5c, 6, 7, 8, 9 (days 6–21) and the stage 1–9 text pages | all rights reserved; personal non-commercial use | 899 MB |
| `closed/` — ESHRE atlas of human embryology | 408 pictures and 31 section pages, oocyte to blastocyst | re-use needs written permission from ESHRE | 135 MB |
| `closed/` — HDBR atlas | 28 section films (CS13–20), stage pages CS7–10 | CC BY-NC-SA 4.0; 3D files on request only | 71 MB |
| `closed/` — UNSW Embryology | stage pages weeks 1–3, 216 images incl. Hertig–Rock specimens | copyright stated on few images; unverified for the rest | 31 MB |
| `closed/` — Kyoto collection | public pages only | any use on request | 1 MB |
| `kaiser-2024-chondrocranium/` | cartilage and bone of the fetal skull at 13 weeks (STL) | CC0 — mirrorable; the other six weeks are about 47 MB inside an 18.5 GB zip | 39 MB |
| `sbiad2325-human-blastocyst-lightsheet/` | one living human blastocyst, days 5–7, nuclei labelled (max-projection film) and one brightfield film | CC0; the full set is about 220 GB | 884 MB |
| `gomez-2022-timelapse-annotations/` | for 704 human embryos: the hour at which each of 16 events happened, from second polar body to hatching | CC BY-NC-SA 4.0; the films themselves are 63 GB | 1 MB |
| `nih3d-other/` | female pelvis with perineal muscles (rights chain unclear: edited from two Thingiverse models); placental blood pool from Doppler ultrasound (CC BY-SA, a licence the mirror tool does not carry) | as stated | 35 MB |

## 3. Studies fetched (`~/incoming/ebooks/prenatal/anatomie/primary-papers-2026-11-29/`)

Twenty-one open-access papers, eighteen as full-text XML from the Europe PMC
interface and three as PDF. Among them: the 2025 Istanbul consensus with its
table of timings for the first days; Eisenbach 2025 on sperm navigation in
humans; Corkidi-group papers on the 3D beat; Shahbazi 2016 (human embryo in
culture to day 13); Molè 2025 (implantation modelled in vitro to day 14);
Bianchi 2014 (the egg's receptor for the sperm); Ami 2019 (MRI of head
moulding in the second stage of labour); Vidal 2025 (uterine peristalsis on
cine MRI); Tun 2021 (placenta by synchrotron); Kaiser 2024 (fetal
chondrocranium); Ebbing 2025 (cord length); Parga 2018 (recorded womb
sounds).

**Not obtained — the publisher or archive pages refuse automated download;
they open in a browser:** Wang & Larina 2021 and 2023 (the egg watched in the
living mouse tube), Scully 2025, Domingo-Muelas 2023, Coticchio 2025, Zhang
2010 (labour curves), Corkidi 2023, Istanbul consensus 2011, Kunz 1996 and
1998 (sperm transport by the uterus), Magann 2001 (amniotic fluid). URLs are
in the two sweep reports.

**Closed, need a library:** Nir 2002 ("The fertilization dance"), Wilcox 1988
and 1999, Williams 1993 (sperm counted in the human tube), Suarez & Pacey
2006, Kunz 2007, Leyendecker 2004, Deglincerti 2016, Hertig & Rock 1973,
Bamberg 2017, Gerhardt & Abrams 2000, Querleu, Brace & Wolf 1989, Righard &
Alade 1990, Widström 2011.

## 4. Large open sets, fetched to the NAS for looking only

Since the afternoon of 2026-11-29 `models/` is a symlink to the NAS
(`/Volumes/Haufen/free-datasets`); everything in §1 and §2 lives there, and
these were downloaded straight to `models/_local/`. Each folder has a
`SOURCE.md`. State as of the morning of 2026-11-30; complete means every
file matches the size the repository announces.

| folder in `_local/` | dataset | licence | size | state | why it matters |
| --- | --- | --- | --- | --- | --- |
| `gomez-2022-timelapse/` | Gomez human embryo time-lapse, 704 embryos, seven focal planes | CC BY-NC-SA 4.0 | 63 GB | complete | the first five days as film, from living embryos |
| `sbiad2325-human-blastocyst-lightsheet-full/` | Niakan-lab live light-sheet human blastocysts (S-BIAD2325) | CC0 | ~220 GB | complete (nine zips, three embryos) | the only 3D film of a living human blastocyst |
| `sbiad915-human-embryo-compaction/` | Maître-lab human embryo compaction (S-BIAD915) | CC BY 4.0 | 59 GB | complete | cell shapes of the eight-to-sixteen-cell embryo in 3D |
| `sperm3dvid-2025-multifocal-stacks/` | 3D-SpermVid raw image stacks | CC BY 4.0 | 272 GB | complete | the pictures behind the sperm curves |
| `sbiad2356-mouse-sperm-pvs-fusion/` | Gourier, sperm entering the space under the zona (S-BIAD2356), **mouse** | CC BY 4.0 | 22 GB | complete | the only deposited film of the crossing |
| `sbiad2533-mouse-oviduct-cilia/` | Scully, mouse oviduct with cilia and egg transport (S-BIAD2533), **mouse** | CC BY-NC 4.0 | 96 GB of 2.2 TB (cap) | complete up to the cap | the tube as a stage |
| `sbiad1398-human-blastocyst-confocal-nodal/` | human blastocysts, fixed, confocal (S-BIAD1398) | as in `SOURCE.md` | 57 of 65 GB (cap) | complete up to the cap | cell counts and layers at days 5–7 |
| `kaiser-2024-chondrocranium-full/` | Kaiser fetal chondrocranium, whole deposit | CC0 | 18.6 GB | complete | weeks 13–19 |
| `tun-2021-placenta-synchrotron/`, `empiar-10562-10563-tun-placenta-synchrotron/` | placenta by synchrotron (Zenodo 4249627; EMPIAR-10562) | CC BY 4.0; EMPIAR releases under CC0 | 0.6 GB; 67 of 81 GB (cap) | complete; complete up to the cap | villi and vessels below a micrometre |
| `human-organ-atlas-hipct/` | Human Organ Atlas: a uterus (not gravid) and a placenta by HiP-CT | CC BY 4.0 | 16 GB; 8 GB + 56 GB | uterus complete at 80/40/20 µm; placenta complete at 154/77/38 µm; the 19 µm volume stopped at 20.7 of 56 GB (the server does not resume) and is abandoned unless fetched through Globus | whole organs at tens of micrometres |
| `bodyparts3d-4.0/` | BodyParts3D | CC BY 4.0 (changed 2025) | 0.2 GB | complete | adult male; includes testis, epididymis, seminal vesicle, prostate and penile structures; no uterus |
| `gro-10.25625-i8vfld-placenta-3d/` | Göttingen placenta set | as in `SOURCE.md` | cap 30 GB | complete up to the cap | |

The Human Organ Atlas files came through the site's own public reader
session, one file at a time. The EBI server dropped many transfers; each
set needed two to six resumed runs before all sizes matched.

**Correction to the first version of this note:** BodyParts3D does carry male
genital organs as shapes, so §5's "penis or testis" gap is closed for the
adult male at atlas-model quality. Vagina and cervix remain missing.

## 5. Looked for and not found anywhere, at any licence

- a **vagina or cervix** as a shape (penis and testis exist in BodyParts3D,
  see §4; the female side of the opening scene has no measured anatomy to
  stand on and will be authored from atlases);
- any **sperm inside the female tract** as data; the egg in the living tube
  exists only for the mouse, and only "on reasonable request";
- **fertilisation in a human**, filmed and deposited; calcium pulses or the
  zinc release as recordings (not searched to the end);
- **days 7–14 in three dimensions**: implantation site, lacunae, the embryo
  in the wall — only the Hertig sections, all rights reserved;
- a **pregnant uterus week by week**; membranes, decidua, spiral arteries,
  the cord's coiling as shapes;
- a fetal **skull vault with sutures and fontanelles**; moulding as data (Ami
  2019 published pictures and numbers, no deposit);
- **labour**: no descent, rotation, pelvic-floor or cardinal-movement
  dataset; no open film of the first hour after birth.

## 6. What changed in the mirror tool

`atlas/tools/mirror.ts` and `mirror/manifest.ts` (commit `fd3a3f3` on branch
`mirror-dataverse-and-womb-surround-deposits`; the ten mirrors of §1 are
pushed to GitHub under `embryogenesis/`): a Harvard
Dataverse origin with an exact licence check; CC BY-NC-SA 4.0 as a licence
text and as an NIH 3D licence id; a `remote => local` filename form for hosts
that serve a file from a path that is not its name. The earlier
`crl-2025-fetal-brain-atlas` entry, which could not run, now does.
