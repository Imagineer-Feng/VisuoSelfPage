# VisuoSelf Project Page

Static project website for **VisuoSelf: Embodied Self-Recognition via Visuomotor Contingencies**, featuring an architectural blueprint hero header and all original figures (Figures 1–10 + simulation/physical evidence panels) and tables (Tables 1–4) rendered directly from the paper manuscript.

## Key Features

- **Floating Glass Pill Navigation + Dark Blueprint Hero**: Adaptive floating pill navbar, subtle kinetic visuomotor command-pulse bar (`CMD [ ↑ ↓ ← → ]`), and a clean 3-button action bar (**Paper**, **GitHub**, **Dataset**).
- **100% Original Paper Figures & Tables (exact final numbering)**:
  - **Main-Paper Figures 1–10**: Figure 1 (Teaser), Figure 2 (Overview), Figure 3 (Evidence panels), Figure 4 (Cue ladder accuracy), Figure 5 (Simulation image-change distributions), Figure 6 (Difficulty radar), Figure 7 (Choice vs. Judgment), Figure 8 (PTC outcomes), Figure 9 (Physical UR5 recordings & recalls), Figure 10 (External capability gap);
  - **Main-Paper Tables 1–3**: Table 1 (Benchmark Comparison), Table 2 (Database Validation), Table 3 (Full 19-column Simulation Leaderboard, sortable & filterable);
  - **Appendix Supplements**: Appendix Figure 11 (6 scene–format simulation inputs), Appendix Figure 18 (6 physical UR5 self/non-self panels), and Table 40 (Appendix J, Physical UR5 results).

## Local Preview

```bash
cd website
python3 -m http.server 8000
# Open http://localhost:8000
```

## Updating after arXiv Publication

Once the arXiv identifier is assigned (e.g., `2612.xxxxx`):
1. Update the Paper links in `index.html` (`assets/pdf/visuoself-paper.pdf` → `https://arxiv.org/abs/2612.xxxxx`) if desired.
2. Add `eprint = {2612.xxxxx}` and `archivePrefix = {arXiv}` to `assets/visuoself.bib` and `#bibtex-block` in `index.html`.
3. Update the Dataset button (`href="#dataset"`) to the Hugging Face Datasets URL once public.
