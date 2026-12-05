# Data Safety

## Mandatory `.bak` backup before every data-file write

Before any script or command overwrites a benchmark data file, it must first copy the existing file to the same path with a `.bak` suffix.

This applies to every data file, including:

- `*.scores.json`
- `*.results.json`
- `*.points.json`
- `data/text-bench-models.json`
- `data/projects.js`

Never overwrite an existing data file without first preserving its previous contents as `<filename>.bak`.
