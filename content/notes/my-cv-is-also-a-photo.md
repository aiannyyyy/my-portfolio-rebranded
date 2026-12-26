I came across [one-file](https://github.com/bryllim/one-file) by Bryl Lim: a small Python script that builds **one file that is several files at once**. I used it to make one for myself. It's 32 KB, and what it opens as depends only on the file extension:

- [**.jpg**](/one-file/john-adrian-ticatic.jpg): my photo
- [**.pdf**](/one-file/john-adrian-ticatic.pdf): my one-page résumé
- [**.html**](/one-file/john-adrian-ticatic.html): a small personal site, which shows the photo by loading itself as an image
- [**.zip**](/one-file/john-adrian-ticatic.zip): the source that built it

All four links are the same bytes under different names. Running `python john-adrian-ticatic.jpg` prints the résumé in the terminal, and `python john-adrian-ticatic.jpg rebuild` rebuilds the file from itself, byte for byte.

## How it works

Each format looks for its signature in a different place, so they can share one file:

- **JPEG** readers start at the first bytes, so the file begins as a normal photo. A JPEG comment near the start holds the other formats' openings.
- **HTML** parsers skip junk, so the binary parts sit inside an HTML comment that closes just before the page.
- **PDF** readers look for `%PDF-` in the first kilobyte. That header is in the same JPEG comment, and the first PDF object swallows the photo data.
- **ZIP** readers start from the end, so the archive is the last thing in the file, with the PDF's trailer tucked into the ZIP comment.
- **Python** can run any ZIP that contains `__main__.py`.

The script writes the PDF by hand, with no libraries. Reading it was a good lesson in how much of a file format is just agreed-upon byte positions.

## What I tested on Windows

The original was checked on macOS, so I tested my copy on Windows:

- **Photo:** opens normally.
- **PDF:** one page in Microsoft Edge (its Adobe Acrobat engine) and in poppler's `pdftotext`.
- **Website:** works in Edge at desktop and phone widths.
- **ZIP:** Python's `zipfile` reads it with no errors.
- **Python:** prints the résumé, and `rebuild` gives an identical file.
- **Word (.docx):** fails. Word says the file is corrupted.

The Word version failed, so I looked into why. The Word parts themselves are fine: repackaged into a plain ZIP, Word opens them. The problem is position. Word expects the ZIP to start at the first byte of the file, and in this trick the photo has to come first. That can't change without breaking the photo, so my copy leaves Word out.

## Why my real CV is still a normal PDF

This is a fun file for developers, not something I send to recruiters. Malware uses the same trick, a file that is two formats at once, so email filters and company security tools may quarantine it. Applicant tracking systems may also reject it. For applications I use my [regular CV](/JohnAdrianTicatic_CV.pdf). This file is here for anyone curious how it works.
