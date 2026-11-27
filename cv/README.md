# Public CV source

This directory contains the privacy-safe source used for the PDFs published on
the website.

The current maintained sources are the nine `.tex` files in this directory.
Synchronize these sources and both built PDFs to `My Job Applications/Public CV`,
with the short and long PDFs also copied to `My Job Applications/CV.pdf` and
`CV_long.pdf`. Reconcile newer changes at either location before copying. Legacy
`ccv-public-record.tex` and slide inventories are historical inputs, not a reason
to overwrite later corrections in the maintained sources.

The 30 October 2026 audit matched all 156 unique arXiv author-feed identifiers
against `publications.tex` and `data/publications.json` (162 scholarly records).
The long CV contains the complete publication and supervision/presentation
record; the one-page short CV names the current group and links recent papers
and talks to their full records. Personnel corrections supplied by the owner
take precedence over older institutional profiles.

- `professional-record.tex` is generated from the already privacy-screened
  professional record. It intentionally stops before the stale publication
  section.
- `publications.tex` and `data/publications.json` come from the same
  arXiv/INSPIRE/ORCID refresh.
- `recent-presentations.tex` adds verified 2026 talks to the presentation
  section, in the same numbered-entry layout as the main record.
- `recent-broadcast-interviews.tex` adds verified current YouTube interviews
  to the Broadcast Interviews subsection.
- The 570-file slide inventory is not embedded in the CV. It remains in
  `data/talks-catalog.json` for the website's Talks page, where duplicate file
  formats and archival material can be presented appropriately.

Refresh and build from the repository root:

```sh
python3 scripts/prepare_public_cv.py \
  --screened-record "/path/to/ccv-public-record.tex" \
  --output cv/professional-record.tex
python3 scripts/refresh_publications.py \
  --output data/publications.json \
  --latex-output cv/publications.tex
cd cv
PATH="/Library/TeX/texbin:$PATH" pdflatex -interaction=nonstopmode -halt-on-error niayesh-afshordi-cv-long.tex
```

After visual verification, copy `niayesh-afshordi-cv-long.pdf` to
`public/downloads/niayesh-afshordi-academic-cv.pdf` and to the maintained local
Job Applications folder.
