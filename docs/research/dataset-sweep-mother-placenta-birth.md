<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->
# Dataset sweep: mother, placenta, birth

Date of sweep: 2026-11-29. Scope: what to mirror for the maternal side of pregnancy and for birth, beyond the coarse 2 mm phantoms already held (`prior-work-and-models.md` §4.3-4.5).

## How this was produced

- Every licence string, size, DOI and file name below was read from an API response in this session. Where a value was not seen in a response it is marked UNVERIFIED.
- NIH 3D: `https://3d.nih.gov/api/entries/<3DPX-id>`, field `submissions[-1].metadata.license`; sizes are `fileSize` of `inputFiles` plus `workflowRuns[].outputFiles` (thumbnails excluded). "Sum" therefore counts every derived format (blend, glb, stl, wrl, x3d, png); the mesh actually wanted is smaller and named as "largest file" or "input file".
- Zenodo: `https://zenodo.org/api/records?q=...&type=dataset` and `/api/records/<id>`; Dryad: `https://datadryad.org/api/v2/search`; Harvard Dataverse: `/api/search` and `/api/datasets/:persistentId/` (needs a `User-Agent` header, bare urllib gets 403); BioStudies: `/api/v1/studies/<acc>` and `/api/v1/BioImages/search`; Figshare: `POST /v2/articles/search`. Europe PMC for papers.
- The sandbox blocks outbound network by default; the API calls ran with the sandbox disabled for those commands only.
- Marks: OPEN (CC0 / CC BY / BY-SA / BY-NC / NC-SA / NC-ND), TERMS, GATED, ABSENT.
- Size caveat for Kaiser: the per-file STL sizes were read from the central directory of the remote ZIP by an HTTP Range request (3 MB tail), no payload downloaded.

## Candidates (sorted by value) — see §Records for the details behind each row

Sizes are what the API returned; "UNVERIFIED" means the API did not give it. Mirror size = the part worth taking.

| # | Candidate | Mark / licence string | Covers | Mirror size | Largest file |
|---|---|---|---|---|---|
| 1 | HRA 3D reference organs on NIH 3D (R1): uterus, tubes, ovaries, female pelvis, placenta, bladder, male pelvis, prostate | OPEN, `CC-BY` | non-gravid female reproductive organs, term placenta, prostate | about 0.9 MB (uterus GLB) to 15 MB per organ; all organs about 170 MB incl. derived formats | placenta blend 15.3 MB |
| 2 | Barapatre et al., placental cotyledon micro-CT + STL (R3) | OPEN, `CC0 1.0` | villous tree, intervillous inlets, term | 1.9 MB (small STL) to 1838 MB all | 991 MB TIFF |
| 3 | Kaiser et al. fetal chondrocranium, BioStudies S-BSST1227 (R2) | OPEN, `CC0` | 13-19 wk skull base cartilage + bone, 14 STL | 310 MB (14 STL, by Range request) or 96.7 MB masks zip | 18.47 GB zip (STL 43 MB max) |
| 4 | Columbia, five term pregnant uteri + cervices from MRI, STL (R10) | OPEN, page text "Creative Commons Attribution-NonCommercial-ShareAlike 4.0" (API rightsList empty) | gravid uterus and cervix at 38-39 wk, n = 5 | 8.17 MB | 8.17 MB zip |
| 5 | Tun et al. synchrotron placenta: Zenodo 4249627 (R4) and EMPIAR-10562/10563 (R11) | Zenodo OPEN `cc-by-4.0`; EMPIAR TERMS (licence not in API response) | villous tree + vessels at 0.81 um | 167 MB (Zenodo volume); EMPIAR 75.3 GB | EMPIAR 75.3 GB |
| 6 | Reichmann et al., placenta X-ray phase-contrast 3D, GRO.data (R12) | OPEN, DataCite rightsList `Creative Commons Zero v1.0 Universal` | placenta 3D reconstructions + U-Net segmentations | UNVERIFIED (host unreachable) | UNVERIFIED |
| 7 | HOA / HiP-CT: placenta donor MR-1, uterus donor AUMC-005 (R13) | OPEN per DataCite `Creative Commons Attribution 4.0 International` | whole-organ synchrotron tomography, 19-20 um | UNVERIFIED (multi-GB expected) | UNVERIFIED |
| 8 | NIH `3DPX-017321` female pelvis with perineal structures and musculature (R14) | OPEN, `CC-BY` | pelvic floor muscles, perineum | 217.6 MB all | WRL 77.0 MB |
| 9 | NIH `3DPX-003108` placental blood pool, 3D Doppler (R14) | OPEN, `CC-BY-SA` | placental vascular space | 135.1 MB all | WRL 47.7 MB |
| 10 | NIH `3DPX-016829`, `000410` CC-BY pelvic bone models (R14) | OPEN, `CC-BY` | pelvis bone | 424 MB / 13 MB all | WRL 110.6 MB / STL 3.3 MB |
| 11 | NIH `3DPX-003377`, `003365` 28 GW skull base, 26 wk occipital (R14) | OPEN, `CC-BY-NC-SA` | fetal skull bones, one specimen FC117 | 23.0 MB / 6.5 MB all | STL 5.7 MB / 3.7 MB |
| 12 | NIH NC-SA set: `020529` Fontana placental vessels + foetus, `020530` Steger perineum, `014841`, `015843`, `015682`, `023525` pelvis sets (R14) | OPEN, `CC-BY-NC-SA` | historical wax placenta/vessels, perineum, articulated pelvis | 149 / 350 / 728 / 95 / 81 / 158 MB all | WRL 126.8 MB (014841) |
| 13 | NIH `3DPX-023523` uterus, SimLab Hamburg (R14) | OPEN, `CC-BY`; DOI 10.60705/3dpx/23523.2 | surgical-training uterus mesh | 172.3 MB all | WRL 79.3 MB |
| 14 | BodyParts3D (R15) | OPEN, `CC BY` (page: CC Attribution 4.0 International) | adult male: prostate, perineum, urethra, bladder, pelvic girdle | 62 MB (part-of OBJ) / 136 MB (is-a OBJ) | 136 MB zip |
| 15 | Z-Anatomy (R15) | OPEN, `CC BY-SA 4.0` (repo License.txt) | Blender atlas; genital content UNVERIFIED | 86.7 MB zip | 86.7 MB |
| 16 | Fischer & Mitteroecker; Betti & Manica pelvis data (R5) | OPEN, `CC0` | pelvic landmarks / birth-canal shape, numbers only | 0.15 MB; 0.04 MB | 0.15 MB CSV |
| 17 | Stansfield et al. 2021 pelvic floor FEA paper + SI (R6) | OPEN, `cc-by-4.0` | documents; no meshes | 8.5 MB | 7.4 MB SI |
| 18 | TotalSegmentator dataset v2 (R16) | OPEN, `cc-by-4.0` | 1228 CT, 117 structures; female reproductive labels UNVERIFIED | 23.6 GB | 23.6 GB |
| 19 | PFUS1 pelvic floor ultrasound segmentation (R8) | OPEN, `cc-by-4.0` | 2D, 110 patients, 8 structures | 5.8 GB | 5.8 GB |
| 20 | UT-EndoMRI ovary segmentation (R9) | OPEN, `cc-by-4.0` | ovary labels in endometriosis MRI | 8.0 GB | 8.0 GB |
| 21 | EHG + dynamic MRI with uterus and bladder surfaces (R7) | GATED (Zenodo `access_right: restricted`; record licence id `cc-by-4.0`) | uterus surfaces, 11 non-pregnant women | UNVERIFIED (files array empty) | UNVERIFIED |

## Records

### R1. Human Reference Atlas 3D reference organs, Visible Human Female/Male, on NIH 3D — OPEN (CC-BY)

All carry `metadata.license` = `CC-BY`, collections `Human Reference Atlas 3D Reference Object Library` + `Visible Human Female` (or `Male`), no DOI in NIH metadata. Attribution field (uterus): "Kristen Browne; Heidi Schlehlein. 2022. 3D Reference Organ for Uterus v1.1. https://doi.org/10.48539/HBM228.JBNJ.299". Source organ: segmentation of the NLM Visible Human Female (one adult woman, non-gravid). Age/stage: adult; not pregnant. Direct input file at `https://nih3d-v2-data-cln-media-prod.s3.amazonaws.com/<fileId>/<name>` (the entry JSON lists `s3Location`). Download page `https://3d.nih.gov/entries/<id>`.

| NIH id | Title | Sum of files (MB) | Largest file |
|---|---|---|---|
| 3DPX-020996 | Uterus, Female (body, cervix, lower uterine segment as UBERON tags) | 9.25 | vh_f_uterus-nih3d.blend 3.28 MB; input GLB `VH_F_Uterus.glb` 0.91 MB |
| 3DPX-020964 | Fallopian Tube, Female, Left | 5.40 | blend 1.66 MB |
| 3DPX-020965 | Fallopian Tube, Female, Right | 5.05 | blend 1.62 MB |
| 3DPX-020979 | Ovary, Female, Left | 0.08 | STL 0.02 MB |
| 3DPX-020980 | Ovary, Female, Right | 2.09 | overlay png 0.65 MB |
| 3DPX-020984 | Pelvis, Female (bone) | 19.58 | blend 6.30 MB |
| 3DPX-020985 | Placenta, Full Term, Female | 33.42 | blend 15.29 MB |
| 3DPX-020995 | Urinary Bladder, Female | 10.95 | blend 3.20 MB |
| 3DPX-020977 / 020978 | Breast (mammary gland), left / right | 62.09 (left) | WRL 21.5 MB |
| 3DPX-020992 | Body, Female (united) | 1049.75 | blend 453 MB — over the 5 MB limit; not fetched |
| 3DPX-021014 | Pelvis, Male | 17.18 | blend 5.40 MB |
| 3DPX-021015 | Prostate, Male | 30.63 | blend 15.56 MB |
| 3DPX-021022 | Body, Male (united) | 768.51 | blend 336 MB |

Why it matters: first openly licensed separate uterus, tubes, ovaries, bladder, placenta (shape from the HRA library, not an imaged placenta; provenance of the "full term" mesh UNVERIFIED), male pelvis and prostate. Smooth reference surfaces, not patient-specific. No testis, penis, vagina or pelvic-floor muscle in the library as indexed (index grep, see "Looked for"). Ethics: derived from the NLM Visible Human data set; no consent text in the NIH record.

### R2. Kaiser et al. 3D atlas of the human fetal chondrocranium in the middle trimester — OPEN (CC0)

- BioStudies `S-BSST1227`, released 2023-11-10 (`ReleaseDate` attribute), attribute `License` = `CC0`, URL `https://creativecommons.org/publicdomain/zero/1.0/legalcode`. Title: "3D atlas of the human fetal chondrocranium in the middle trimester". Description: "MicroCT data and 3D models of the human fetal chondrocranium of human embryos 13-19 weeks. Dataset includes raw tomographic slices and manually segmented bone and cartilage." Age convention: "weeks" as labelled in the file names; GA vs post-fertilisation UNVERIFIED in the record. Authors/DOI of the paper: see papers table (UNVERIFIED here).
- Files (API `section.files`): `Human_embryo_atlas.zip` 18,471,131,265 bytes (18.47 GB); `Segmented_masks.zip` 96,717,967 bytes (96.7 MB); `Human_embryo_atlas_File-list.xlsx` 304,321 bytes.
- File list (xlsx, 12,248 rows): 12,234 TIFF micro-CT slices, 14 STL, resolution column 25 um (13 weeks) to 35 um (19 weeks).
- The 14 STL, uncompressed sizes read from the ZIP central directory (MB): 13 wk bone 2.1 / cartilage 34.5; 14 wk 3.8 / 43.0; 15 wk 8.1 / 42.4; 16 wk 14.5 / 41.0; 17 wk 3.0 / 33.5; 18 wk 11.1 / 33.7; 19 wk 10.8 / 28.2. Total about 310 MB. Inside the ZIP as `<N>weeks/3Dmodel/<N>weeks_bone.stl` and `..._cartilage.stl`.
- Download base: `https://ftp.ebi.ac.uk/biostudies/fire/S-BSST/227/S-BSST1227/Files/<file>` (HEAD returned 200, `Accept-Ranges: bytes`). A subset can therefore be taken by Range requests against the ZIP (read the central directory from the last ~3 MB, then fetch each STL's local header and deflate stream); no need to pull the 18.5 GB. Alternative: the 96.7 MB `Segmented_masks.zip` (contents not inspected, UNVERIFIED whether masks or meshes).
- Why: only openly licensed fetal skull cartilage/bone surfaces by week; the chondrocranium is not the vault with sutures, so fontanelle/suture geometry is still absent.
- Ethics statement: not read (UNVERIFIED).

### R3. Barapatre et al. micro-CT of a human placental cotyledon, with STL villous-tree model — OPEN (CC0)

- Harvard Dataverse `doi:10.7910/DVN/9EPK2V`, published 2025-07-17, version 1. `latestVersion.license` = {name "CC0 1.0", rightsIdentifier CC0-1.0}. Title: "Micro-CT volume of a human placental cotyledon and .stl files of the placenta model created from the micro-CT data". Author listed first: Barapatre, Nirav (LMU Munchen). Description: whole cotyledon of a born (term) placenta, micro-CT at 50 um voxel, binarised, scaled x8 for 3D printing with arterial inlets/venous outlets, used to visualise maternal blood flow in the intervillous space.
- Files (MB): `MicroCT_Volume_Human_Placenta_Cotyledon_16bit_50micron_voxel.tif` 991.48; `..._binarized.tif` 495.87; `Placenta_Model_VillousTree_Support.stl` 139.72; `Placenta_Model_VillousTree_RAW.stl` 117.68; `Module_Inlet_Spiral.stl` 31.43; `Module_Inlet_Spiral_dilated.stl` 27.09; `Module_Inlet_Straight_dilated.stl` 16.91; `Placenta_Model_Lid.stl` 15.83; `Module_Inlet_Straight.stl` 1.93. Total 1837.9 MB; largest 991.48 MB.
- Download pattern: `https://dataverse.harvard.edu/api/access/datafile/<id>` (ids 11787982-11787990, e.g. 11787987 = VillousTree_RAW.stl). Pick the two small STL (`Module_Inlet_Straight.stl` 1.93 MB, `Module_Inlet_Spiral.stl` 31 MB) or the 118 MB villous tree.
- Why: the only open human villous-tree geometry found; the intervillous space with spiral-artery-style inlets. Term only. Ethics: not stated in the record (UNVERIFIED).

### R4. King/Tun et al. synchrotron micro-CT of human placenta, 512^3 sub-volume + U-Net models — OPEN (CC BY 4.0)

- Zenodo `4249627`, doi 10.5281/zenodo.4249627, 2020-11-06, licence id `cc-by-4.0`. Title: "2d U-net models trained to segment human placental maternal/fetal blood volumes and blood vessels from syncrotron micro-..." (title truncated in my output). Creators: King, Oliver N. F.; Tun, Win M.; Poologasundarampillai, Gowsihan; Bischof, Helen (first four). Content per description: one 512 x 512 x 512 uint8 HDF5 volume from Diamond Light Source I13-2 (visits MG23941, MG22562), in-line phase-contrast synchrotron micro-CT of human placental tissue, plus two binary 2D U-Net models (maternal/fetal blood volumes; blood vessels).
- Files: `specimen1_512cube_zyx_800-1312_1000-1512_700-1212_DATA.h5` 166.6 MB; two `.pkl` models 213.3 MB each. Total 593.2 MB.
- URL: `https://zenodo.org/api/records/4249627/files/specimen1_512cube_zyx_800-1312_1000-1512_700-1212_DATA.h5/content`.
- Why: a raw villous/vessel volume (no labels in the deposit, only models; voxel size UNVERIFIED). Companion software record Zenodo 4252563 (DiamondLightSource/placental-segmentation-2dunet, licence id `other-open`).

### R5. Fischer & Mitteroecker pelvis shape data — OPEN (CC0), numbers only

- Dryad `doi:10.5061/dryad.2d728` (also on Zenodo 4994246), 2016-04-08, licence `https://spdx.org/licenses/CC0-1.0.html`; one file `fischer_mitteroecker_pelvisdata.csv` 153,744 bytes. "Covariation between human pelvis shape, stature, and head size alleviates the obstetric dilemma" (PNAS 2015; year of paper UNVERIFIED from the record). Landmark/shape coordinates and head circumference, no meshes.
- Betti & Manica: Dryad `doi:10.5061/dryad.1gk3014` (Zenodo 4960503), CC0, `Dataset.csv` 39,885 bytes: "Human variation in the shape of the birth canal is significant and geographically structured" (2018-10-04). Birth-canal measurements.
- Dryad `doi:10.5061/dryad.tqjq2bvzq`: "3D skeletal pelvic landmarks from anthropoid primates", CC0, 1.41 MB, 2021-05-28 (non-human comparative).

### R6. Stansfield et al. 2021, FEA of the pelvic floor and the birth canal (PNAS) — OPEN (CC BY 4.0), documents only

- Zenodo `4723996`, doi 10.5281/zenodo.4723996, 2021-04-25, licence `cc-by-4.0`. Files: `2021_fea_pelvic_floor.pdf` 1.11 MB; `Stansfield et al. (2021). SI Appendix.pdf` 7.43 MB. Authors: Stansfield E, Kumar K, Mitteroecker P, Grunstra N. The deposit holds the paper and SI, not the FE meshes (no mesh file listed).
- URL: `https://zenodo.org/api/records/4723996/files/2021_fea_pelvic_floor.pdf/content`.

### R7. EHG + dynamic MRI dataset with subject-specific uterus and bladder surfaces — GATED (restricted on Zenodo)

- Zenodo `23183772`, doi 10.5281/zenodo.23183772, 2026-10-06, licence id `cc-by-4.0`, but `metadata.access_right` = `restricted` and the `files` array is empty. Title: "Simultaneous transabdominal EHG and dynamic MRI dataset for uterine-bladder source separation (anatomical surfaces, elec...". 20 sessions, 14 volunteers (11 female, 3 male), 8-channel EHG, subject-specific uterus and bladder surfaces from manual T1w segmentation stored as vertex point clouds in `session_data.npz`. Non-pregnant per description (healthy volunteers). Raw DICOM and masks "available from the authors on reasonable request".
- How to get: open the record page `https://zenodo.org/records/23183772` and use the "Request access" form (Zenodo restricted-record flow; exact form not exercised).

### R8. Pelvic floor ultrasound segmentation PFUS1 — OPEN (CC BY 4.0), 2D

- Zenodo `10800787`, doi 10.5281/zenodo.10800787, 2024-06-10, `cc-by-4.0`; `pfus1.zip` 5,807.3 MB. 110 patients, midsagittal ultrasound PNG + JSON polygons for eight structures. 2D only; too big to be worth it unless the labels are needed. Not a mesh source.

### R9. UT-EndoMRI ovary segmentation — OPEN (CC BY 4.0), 8 GB

- Zenodo `15750762`, doi 10.5281/zenodo.15750762, 2025-06-26, `cc-by-4.0`; `UT-EndoMRI.zip` 7,975.9 MB + `SiteScannerInfo.csv`. Endometriosis patients, ovary segmentation labels in MRI. Pathological population; size above any reasonable mirror unless ovary shape is the goal.

### R10. Louwagie/Fang et al., five term pregnant uteri and cervices from MRI — OPEN (CC BY-NC-SA, from page text)

- Columbia Academic Commons, DOI `10.7916/d8-gxv7-2z02` (record page, 2020-12-11), "Patient-Specific Parametric Models of the Gravid Uterus and Cervix from 2D Ultrasound: MRI Solid Models". Creators (first four, DataCite): Fang, Shuyang; Louwagie, Erin Marie; Carlson, Lindsey; Over, Veronica Helen Marquez. DataCite `rightsList` is empty; the record page states "This work is licensed under a Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International License".
- Content: five STL solid models of pregnant uterus + cervix, term (38-39 weeks gestation), from MRI of women scheduled for caesarean (Joyce et al., Placenta 2016, doi 10.1016/J.PLACENTA.2015.12.011), segmented, interpolated, smoothed.
- File: `LouwagieEtAl_2020_MRIModelData.zip`, application/zip, 8.17 MB (page text). Download link on the page: `https://academiccommons.columbia.edu/doi/10.7916/d8-068t-sx28/download` (the file has its own DOI `d8-068t-sx28`). Two sibling records, `10.7916/d8-g3bz-yj53` (2017, ultrasound) and `10.7916/d8-tchz-hs47` (2020, models), show the same licence sentence; their files were not listed.
- Why: the only open patient-derived gravid uterus and cervix surfaces found, term only. Ethics: not read (UNVERIFIED).

### R11. EMPIAR-10562 and 10563, Tun et al. synchrotron placenta — TERMS (licence not in API response)

- `https://www.ebi.ac.uk/empiar/api/entry/EMPIAR-10562/`: title "Micro X ray tomography of mesoscopic placental tissue", entry DOI 10.6019/EMPIAR-10562, released 2021-04-14, dataset size 75.3 GB. Image sets: raw tomogram TIFF sequence (2120 images, 2520 x 2520, 32-bit float, `data/raw_tomogram_data`), segmented data of tissue and vascular network (2 image sets, unsigned byte, `data/segmented_data`), U-Net training data. No licence field in the response, hence TERMS; EMPIAR's site policy was not read here (UNVERIFIED).
- The paper (R-table) says volumes are on EMPIAR (https://empiar.org/10562/ and https://empiar.org/10563); 10563 was not queried. Effective isotropic pixel size 0.81 um (paper methods). Term placentas from St Mary's Hospital, Manchester, written consent, REC 15/NW/0829 (paper, Ethics section).
- The segmented sets are the sensible subset; their sizes are not in the response (UNVERIFIED).

### R12. Reichmann et al. 3D placenta, X-ray phase-contrast tomography — OPEN (CC0, DataCite), file list UNVERIFIED

- GRO.data (Goettingen) DOI `10.25625/i8vfld`, 2024; DataCite `rightsList`: `info:eu-repo/semantics/openAccess` and "Creative Commons Zero v1.0 Universal" (rightsIdentifier cc0-1.0). Creators: Reichmann, Jakob; Salditt, Tim. Description: "3d reconstructions of Human Placenta and U-Net Segmentation and image analysis scripts" for "3D multiscale characterization of the human placenta: bridging anatomy and histology by X-ray phase-contrast tomography", PNAS Nexus 2026 (authors include Tafforeau, Ackermann, Engel). Landing: `https://data.goettingen-research-online.de/citation?persistentId=doi:10.25625/I8VFLD`.
- The Dataverse API and the dataset page returned empty bodies from this machine; files, sizes and byte counts are UNVERIFIED.

### R13. Human Organ Atlas (ESRF, HiP-CT) placenta and uterus — OPEN per DataCite, sizes UNVERIFIED

- `10.15151/esrf-dc-2311938115`: "Overview at 19.19 um of the placenta of donor MR-1, scanned at ESRF on beamline BM18" (2025; creators Reichmann, Jakob; Salditt, Tim; Schaeper, Jannis Justus). `10.15151/esrf-dc-2212115072`: "Overview at 20.026um of the uterus of donor AUMC-005, scanned at ESRF on beamline BM18" (2025; Human Organ Atlas Collaboration; Mittone; Bellier). Both `rightsList`: "Creative Commons Attribution 4.0 International". Landing `https://doi.esrf.fr/10.15151/ESRF-DC-<id>`.
- The DataCite `sizes` and `formats` fields are empty; the landing page returned an empty body to curl and `human-organ-atlas.esrf.eu` serves a JavaScript shell with no usable API found, so file lists, sizes and the download route are UNVERIFIED. Expect volumes in the GB range (UNVERIFIED). Age and sex of donors not in the DataCite description.
- Why: whole-organ uterus and a whole placenta at about 20 um. Donor consent text not read.

### R14. Further NIH 3D entries (all read through `/api/entries/<id>`)

| NIH id | Title | `metadata.license` | Sum of files (MB) | Largest file |
|---|---|---|---|---|
| 3DPX-017321 | Female Pelvis with Perineal Structures and Musculature | CC-BY | 217.64 | 6-1-2018_pelvis-nih3d.wrl 77.0 MB |
| 3DPX-003108 | Placental blood pool (3D map from colour Doppler ultrasound, Nevit Dilmen) | CC-BY-SA | 135.06 | WRL 47.7 MB |
| 3DPX-016829 | Pelvic_Human Skeleton | CC-BY | 424.12 | mysegmenter_pelvic-nih3d.wrl 110.6 MB |
| 3DPX-000410 | Pelvis | CC-BY | 13.25 | STL 3.32 MB |
| 3DPX-000828 | Pelvis | Public Domain | 11.57 | pelve.stl 2.92 MB |
| 3DPX-023523 | Uterus_SimLab_Students for Surgery_Hamburg | CC-BY | 172.28 | uterus-repaired-nih3d.wrl 79.3 MB |
| 3DPX-003377 | Facial bones and cranial base, 28 GW fetal skull | CC-BY-NC-SA | 23.01 | FC117_Skull_Base_28W.stl 5.75 MB |
| 3DPX-003365 | 26 Week Fetal Occipital Bone, Squamous Portion | CC-BY-NC-SA | 6.46 | STL 3.66 MB |
| 3DPX-020529 | F. Fontana (attributed) placental vessels and foetus | CC-BY-NC-SA | 149.16 | placentafontana-repaired-nih3d.wrl 58.9 MB |
| 3DPX-020530 | Perineum by F. J. Steger | CC-BY-NC-SA | 349.65 | INSELMUSEUMperineal_repaired.stl 55.1 MB |
| 3DPX-014841 | Pelvis Bone Set, Adult Female, Articulated | CC-BY-NC-SA | 727.62 | sm_whole_pelvis_0-nih3d.wrl 126.8 MB |
| 3DPX-015843 | Female Pelvis with L4, L5 and proximal femur | CC-BY-NC-SA | 95.40 | All-Female-Pelvic-Models.STL 11.8 MB |
| 3DPX-015682 | Male Pelvis with L4, L5 and proximal femur | CC-BY-NC-SA | 80.74 | 3DPX-015682.zip 25.9 MB |
| 3DPX-023525 | Female Pelvis Remix (holes and pegs) | CC-BY-NC-SA | 158.25 | WRL 9.7 MB |
| 3DPX-004645 | Pelvis and sacrum STL | CC-BY-NC-ND | 63.15 | STL 31.0 MB |
| 3DPX-004744 | Pelvis CT scan ready to print | CC-BY-NC | 317.27 | STL 75.5 MB |
| 3DPX-023174 | Fetal spina bifida lesions for surgical simulator | CC-BY | 217.55 | GLB 16.0 MB |
| 3DPX-023817 | Umbilical venous catheterisation task trainer | CC-BY-NC | 935.96 | WRL 431.9 MB |
| 3DPX-003412 | 11 week fetal ultrasound | CC-BY-SA | 14.72 | STL 3.66 MB (already recorded) |

The index grep (terms: uterus, ovar, fallopian, vagina, cervi, pelvi, placenta, umbilical, fetus/fetal/foetal, skull, penis, testis, prostate, sperm, embryo, pregnan, birth, perine, genital, bladder, obstet, labor, childbirth) returned no entry for testis, penis, vagina, cervix (as an organ), cord, membranes, labour or birth models. Sperm hits are molecular (sperm whale myoglobin) or lab devices. The 3DPX-0209xx to 0210xx block is the HRA Visible Human set (R1); only female and male organs listed there exist.

### R15. BodyParts3D and Z-Anatomy

- BodyParts3D licence page (`https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html`, "Last updated: 2025/02/27") states: "The license for this database is specified in the Creative Commons Attribution 4.0 International", attribution "BodyParts3D, (c) The Database Center for Life Science licensed under CC Attribution 4.0 International". The description page says "License CC BY". This differs from the CC BY-SA 2.1 JP in the brief; Z-Anatomy's attribution text still quotes "CC-BY-SA 2.1 Japan" for the original, so the earlier terms apply to older downloads. Mirror under the current CC BY 4.0 text, quote both.
- Database description: whole-body model of an adult human male. Downloads (HTML `download.html`): `https://dbarchive.biosciencedbc.jp/data/bodyparts3d/LATEST/partof_BP3D_4.0_obj_99.zip` (62 MB), `.../isa_BP3D_4.0_obj_99.zip` (136 MB), plus `partof_parts_list_e.txt` (58 KB). The part-of list (644 lines, grepped) contains prostate (FMA9600), perineum, anal part of perineum, urethra, urinary bladder, pelvic wall, pelvic girdle, pelvic skeleton; it has no testis, penis, uterus, ovary, vagina, placenta (grep returned none).
- Z-Anatomy, GitHub `Z-Anatomy/Models-of-human-anatomy`: `License.txt` states "Creative Commons Attribution-ShareAlike 4.0 International License" (GitHub API licence field reads NOASSERTION). Files: `Z-Anatomy.zip` 86,734,957 bytes; `Z-Biomechanics.7z` 21,644,942 bytes; `TA2.csv` 1,510,396 bytes. Derived from BodyParts3D plus own models; whether it contains testis, penis, uterus, vagina meshes is UNVERIFIED (zip not opened; repo description "Human male model").

### R16. TotalSegmentator and others

- Zenodo `10047292`: "Dataset with segmentations of 117 important anatomical structures in 1228 CT images", licence id `cc-by-4.0`, one file `Totalsegmentator_dataset_v201.zip` about 23,581 MB. Which labels (female genital organs) are present is UNVERIFIED; the label list was not read.
- Zenodo `22759852`: Visible Korean male head dataset, `cc-by-nc-4.0`, 1.69 GB; head only, not relevant.
- Zenodo `20313277`/`20313278`: trained PyTorch weights for MRI placenta segmentation (cc-by-4.0), Zenodo 10358953 and 23376939 placenta segmentation code (cc-by-4.0): software, no geometry. Zenodo `24591782`: KomaMRIPhantoms MRITogether 2026 Placenta Phantom (CC BY 4.0), a simulation phantom; contents not inspected.
- BioImage Archive `S-BIAD1130`: whole equine placenta micro-CT with vessel network (2024); non-human, licence not read.

## Open-access papers

Status column is Europe PMC `isOpenAccess` / `license` as returned. "Free link" = Europe PMC lists a free full-text PDF but states no licence.

| Topic | Paper | DOI | PMCID | Licence as returned | PDF URL | Note |
|---|---|---|---|---|---|---|
| Labour curves | Zhang J et al. 2010, Contemporary patterns of spontaneous labor with normal neonatal outcomes, Obstet Gynecol (Consortium on Safe Labor) | 10.1097/aog.0b013e3181fdef6e | PMC3660040 | isOpenAccess N, licence none (free link, author manuscript) | https://europepmc.org/articles/pmc3660040?pdf=render | read-only; do not mirror |
| Head moulding | Ami O et al. 2019, Three-dimensional MRI of fetal head molding and brain shape changes during the second stage of labor, PLOS ONE | 10.1371/journal.pone.0215721 | PMC6519794 | `cc by` | https://europepmc.org/articles/PMC6519794?pdf=render | Data Availability: "All relevant data are within the paper and its Supporting Information files" -> no separate deposit. Ethics: French IRB "Ile de France II" ID-RCB 2012-A01469-34, informed consent signed |
| Labour MRI | Bamberg C et al. 2017, Evaluating fetal head dimension changes during labor using open MRI, J Perinat Med | 10.1515/jpm-2016-0005 | none | isOpenAccess N | no PDF link | closed |
| Cardinal movements | Iversen JK, Kahrs BH, Eggebo TM 2021, There are 4, not 7, cardinal movements in labor, AJOG MFM | 10.1016/j.ajogmf.2021.100436 | none | isOpenAccess N; licence field `cc by` (inconsistent) | none returned | UNVERIFIED; check publisher page |
| Sperm transport / peristalsis | Kunz G, Beil D, Deininger H, Wildt L, Leyendecker G 1996, The dynamics of rapid sperm transport through the female genital tract, Hum Reprod | 10.1093/humrep/11.3.627 | none | isOpenAccess N, free link | https://academic.oup.com/humrep/article-pdf/11/3/627/1565049/11-3-627.pdf | licence not stated |
| Peristalsis | Kunz G, Noe M, Herbertz M, Leyendecker G 1998, Uterine peristalsis during the follicular phase, Hum Reprod Update | 10.1093/humupd/4.5.647 | none | isOpenAccess N, free link | https://academic.oup.com/humupd/article-pdf/4/5/647/1596355/040647.pdf | licence not stated |
| Peristalsis | Kunz G et al. 2006, Control and function of uterine peristalsis during the human luteal phase, RBM Online | 10.1016/s1472-6483(10)60641-4 | none | isOpenAccess N | none | closed |
| Peristalsis (review) | Vidal A et al. 2025, Cine-MRI for quantifying uterine peristalsis: systematic review and meta-analysis, J Clin Med | 10.3390/jcm14031021 | PMC11818271 | `cc by` | https://europepmc.org/articles/PMC11818271?pdf=render | |
| Contraction propagation | Mikkelsen E et al. 2013, Electrohysterography of labor contractions: propagation velocity and direction, Acta Obstet Gynecol Scand | 10.1111/aogs.12190 | none | isOpenAccess N | none | closed |
| Contraction propagation | Imaz-Higuera J et al. 2026, uterine peristalsis propagation throughout the menstrual cycle (EHG), RBM Online | 10.1016/j.rbmo.2025.105282 | none | isOpenAccess N; licence field `cc by` (inconsistent) | none | UNVERIFIED |
| Placenta imaging | Tun WM et al. 2021, A massively multi-scale approach to characterizing tissue architecture by synchrotron micro-CT, J R Soc Interface | 10.1098/rsif.2021.0140 | PMC8169212 | `cc by` | https://europepmc.org/articles/PMC8169212?pdf=render | preprint bioRxiv 10.1101/2020.12.07.411462 PDF https://www.biorxiv.org/content/biorxiv/early/2021/05/04/2020.12.07.411462.full.pdf (licence `cc by`) |
| Fetal skull | Kaiser M et al. 2024, 3D atlas of the human fetal chondrocranium in the middle trimester, Sci Data | 10.1038/s41597-024-03455-1 | PMC11176318 | `cc by` | https://europepmc.org/articles/PMC11176318?pdf=render | Methods: "13 to 19 weeks of gestation", PTA-stained contrast micro-CT, UBC collection, ethics UBC H22-02933, consent waived for publication; whether weeks are LMP or post-conception: not stated in the passages read |
| Cord length | Ebbing C et al. 2025, Umbilical cord length and neurodevelopmental disorders, PLOS ONE | 10.1371/journal.pone.0322444 | PMC12017576 | `cc by` | https://europepmc.org/articles/PMC12017576?pdf=render | length-by-week tables UNVERIFIED (not read) |
| Amniotic fluid by week | Brace RA, Wolf EJ 1989, AJOG | not returned | none | not found in Europe PMC; Magann EF papers (e.g. 10.7863/jum.2001.20.3.191) returned with free PDF link but not the target | https://onlinelibrary.wiley.com/doi/pdfdirect/10.7863/jum.2001.20.3.191 | the 1989 paper itself ABSENT here |
| Intrauterine sound | Parga JJ et al. 2018, A description of externally recorded womb sounds in human subjects during gestation, PLOS ONE | 10.1371/journal.pone.0197045 | PMC5944959 | `cc by` | https://journals.plos.org/plosone/article/file?id=10.1371/journal.pone.0197045&type=printable | Data Availability: all within paper and SI |
| Intrauterine sound | Yarahmadi S et al. 2024, simulated intrauterine sound on neonates, BMC Pediatr | 10.1186/s12887-024-04604-6 | PMC10863201 | `cc by` | https://bmcpediatr.biomedcentral.com/counter/pdf/10.1186/s12887-024-04604-6 | clinical, not acoustics |
| Intrauterine sound | Gerhardt KJ, Abrams RM 2000, Fetal exposures to sound and vibroacoustic stimulation, J Perinatol | 10.1038/sj.jp.7200446 | none | isOpenAccess N | none | closed; Querleu 1981/1984/1985 titles also returned, all isOpenAccess N |
| Breast crawl | Widstrom AM et al. 2011, Newborn behaviour to locate the breast when skin-to-skin, Acta Paediatr | 10.1111/j.1651-2227.2010.01983.x | none | isOpenAccess N | none | closed |
| Breast crawl | Righard L, Alade MO 1990, Lancet | not returned | none | not found in Europe PMC (query on author + title returned 0) | none | ABSENT here |

Only Zhang 2010 (free manuscript, licence unstated) and the Kunz PDFs (free link, licence unstated) are readable without an explicit open licence; keep them as local reading, not mirror.


## Looked for and not found

Queries are the exact strings used; "0" = zero hits or no relevant hit.

- **Vagina, vulva, penis, testis, epididymis, clitoris as meshes**: NIH 3D index grep (vagina, penis, testis, genital, perine) gave only Perineum (Steger, NC-SA), Female Pelvis with Perineal Structures (CC-BY), no organ meshes; BodyParts3D part-of list grep (penis|testis|vagin|ovar|uter|placent) none; Zenodo `testis OR penis "3D model" anatomy` returned snail and insect figures only. Z-Anatomy contents not opened (UNVERIFIED). ABSENT in verified form.
- **Open pregnant-woman MRI/voxel models other than those held** (FEMONUM, Katja, ICRP-like): Zenodo `FEMONUM` 0 hits; Zenodo `"pregnant woman" AND (voxel OR "computational phantom" OR "anatomical model")` 0; DataCite `titles.title:"pregnant" AND (anatomical OR phantom OR MRI)` returned an irradiation dose dataset (Mendeley Data 10.17632/ty3f56knr9.1, "Fetal dose evaluation during head and breast irradiation", licence none shown, not inspected) and mouse data. ABSENT.
- **Cervix, decidua, membranes (amnion/chorion), spiral-artery remodelling in 3D**: Zenodo `cervix 3D model`, `"placenta" AND (micro-CT OR synchrotron OR "light-sheet" OR "vascular cast")` (67 hits, only the Tun deposit relevant), Europe PMC `TITLE:"spiral artery" AND TITLE:"remodelling" AND OPEN_ACCESS:y AND TITLE:"3D"` 0. The Columbia record R10 covers the term cervix only. ABSENT for decidua, membranes, spiral arteries.
- **Umbilical cord coiling/vessels as geometry**: Zenodo `"umbilical cord" AND (MRI OR CT OR "3D model")` 15 hits, none geometry; Dryad `umbilical cord` none geometry; Europe PMC `TITLE:"umbilical cord" AND TITLE:"coiling" AND TITLE:"gestational age"` 0. NIH: only Fontana wax placenta + vessels (NC-SA) and a catheterisation trainer. ABSENT.
- **Fetal skull with sutures/fontanelles/moulding as meshes**: Zenodo `fetal skull CT`, `neonatal skull`, `"fetal head" AND (moulding OR molding OR MRI)`; Dryad `fetal skull` 0; Europe PMC `TITLE:"fetal skull" AND (TITLE:"statistical shape model" OR TITLE:"CT") AND OPEN_ACCESS:y` 0; Ami 2019 did not deposit data (R-table). Kaiser chondrocranium and the NIH FC117 28 GW base are the only meshes. Sutures/fontanelles ABSENT.
- **Finite-element childbirth models with deposited geometry**: Zenodo `childbirth finite element` (95,310 hits, none relevant), `"pelvic floor" AND (levator OR "finite element")`; Europe PMC `TITLE:"vaginal delivery" AND TITLE:"finite element" AND TITLE:"pelvic floor"` 0 and `TITLE:"finite element" AND TITLE:"childbirth" AND OPEN_ACCESS:y` 0; GitHub repository search (six queries) returned nothing (rate limit or empty; UNVERIFIED). Stansfield 2021 deposits PDFs only (R6). ABSENT.
- **MRI of labour / second stage**: Europe PMC `TITLE:"second stage of labour" AND TITLE:"MRI" AND OPEN_ACCESS:y` 0; Bamberg 2017 closed; Ami 2019 no deposit. ABSENT.
- **Cardinal-movement kinematic data, labour video, first-hour/breast-crawl video datasets**: Zenodo `childbirth simulation` returned surveys and trial data only; Dryad `childbirth` returned social-science sets; Righard & Alade 1990 not found in Europe PMC. ABSENT (recorded negative).
- **Uterus MRI segmentation in pregnancy**: Zenodo `uterus MRI segmentation` returned UT-EndoMRI (non-pregnant, endometriosis), a synthetic uterus orientation dataset (Zenodo 18587285, cc-by-4.0, 0.1 MB, not inspected) and the restricted EHG+MRI record. Placenta MRI: only model weights/code (R16). No open pregnant uterus label volumes. ABSENT.
- **Visible Korean / SIO female pelvis**: Zenodo `"Visible Korean"` gave one head dataset (CC BY-NC); `vkh3.kisti.re.kr` did not respond from this machine (connection failure), so access terms are UNVERIFIED. Open Anatomy Project not checked.
- **Figshare** (`POST /v2/articles/search`, item_type 3, nine queries: placenta, uterus segmentation, pelvic floor, pregnant MRI, fetal skull, umbilical cord, childbirth, cervix, labour MRI): returned journal supplementary tables only, nothing geometric. **Mendeley Data** search endpoint returned "Bad Request"; DataCite queries covered Mendeley records (nothing geometric). **OSF** title search (placenta, pelvic floor, fetal head, uterus MRI): protocols and reviews only. **SimTK**: not queried.
- **Harvard Dataverse** `placenta` also returned `doi:10.7910/DVN/TJ4SNT` "Placenta" (CC0 1.0, 784.8 MB, `gene_peaks.h5mu`, `te_peaks.h5mu`): single-cell multi-omics, not geometry.
- **Placental development timeline with dimensions, cord length by week, amniotic fluid by week**: Europe PMC `TITLE:"Placental" AND TITLE:"development" AND TITLE:"dimensions" AND OPEN_ACCESS:y` 0; `TITLE:"amniotic fluid" AND TITLE:"volume" AND TITLE:"normal" AND OPEN_ACCESS:y` 0; `TITLE:"umbilical cord length" AND (TITLE:"gestational age" OR TITLE:"percentile")` 0. Brace & Wolf 1989 not returned. ABSENT as OA PDFs; use the held corpus.
- **Pregnancy and birth in HRA (Human Reference Atlas)**: the placenta in R1 is labelled "Full Term"; its derivation from imaging is UNVERIFIED.

