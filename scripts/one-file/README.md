# One-file CV

Builds `public/one-file/john-adrian-ticatic.*`: one file that is my photo (`.jpg`), my résumé (`.pdf`), a one-page site (`.html`), a ZIP of these sources (`.zip`), and a Python program.

`build.py` is from [bryllim/one-file](https://github.com/bryllim/one-file) (MIT, license at the top of the file), used unchanged. Python 3, no dependencies.

Rebuild after editing `resume.txt` or `site.html`, from the repo root:

```bash
python scripts/one-file/build.py public/image.jpg scripts/one-file/resume.txt scripts/one-file/site.html -o public/one-file/john-adrian-ticatic.jpg
cd public/one-file && for e in pdf html zip; do cp john-adrian-ticatic.jpg john-adrian-ticatic.$e; done
```

Keep `resume.txt` in step with the main CV. Microsoft Word can't open the `.docx` form (it needs the ZIP at the start of the file), so the site doesn't offer it.
