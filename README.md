# Ayodeji Adigun

A static Astro portfolio for GitHub Pages. The home page pairs photographs from my practice with the software I build. The three case studies are Markdown.

## Local development

Use Node 24 and npm. Run `npm ci`, then `npm run dev`. For a production preview, run `npm run build` and `npm run preview`. Check changes with `npm run check` and `npm run lint`. The lint script checks formatting with Prettier. Type checking runs separately.

## Editing

### Counterturn recordings

The first `npm run dev` or `npm run build` fetches about 20 MB from the [v0.1.0 release](https://github.com/validayo/counterturn/releases/tag/v0.1.0). The same build runs for Pages. `scripts/recordings.mjs` verifies the SHA-256 hashes before saving the two fast-start MP4s under `public/recordings/`. They are ignored by Git. Subsequent runs reuse verified files, including offline. For a disconnected build, place the two unchanged release MP4s there first.

The watch page uses standard controls and loads neither video until requested. Its posters are frames at 26 seconds and 56 seconds. The original English WebVTT files in `src/captions/` also supply the transcripts. The footage has visible titles and captions, so the optional caption track starts off unless the browser prefers it. When updating, review the footage, checksums, durations, caption text and download links together. Test forward and backward seeks on the served site.

#### Replacing the primary recording

The first entry in `src/recordings.json` is the primary player. The others remain available by their own anchors. The current demo stays at `#demo` and the technical walkthrough at `#technical`.

1. For a local review, save the narrated H.264/AAC recording as `public/recordings/narration.mp4`, a matching frame as `public/recordings/narration.webp`, and English captions as `src/captions/narration.vtt`. Use plain WebVTT cues. The page builds the collapsed transcript from their text.
2. Copy the demo entry to the beginning of the array. Set its ID to `narration`, its title to `Narrated walkthrough`, and `narrated` to `true`. Enter its duration, width, height and lowercase SHA-256. In PowerShell, run `(Get-FileHash public/recordings/narration.mp4).Hash.ToLowerInvariant()`. Use an empty string for `release` while the file is local. Rename the original demo's display title to `Silent demo`. Leave its ID, release and files intact.
3. Run `npm run build` and `npm run preview`. Test the soundtrack, captions, transcript and seeking on both screen sizes. An empty release skips the remote download and archival links. A clean build will need the local MP4 until it has a release.
4. After release approval, supply the GitHub release tag containing `narration.mp4` and `narration.vtt` in the new entry. Commit the metadata, poster and captions only. Verify the deployed watch page before updating the Counterturn README.

### Content and interactions

- Edit projects, roles and skills in `src/data.ts`. The introduction and education section are in `src/pages/index.astro`.
- Keep the lead figure in each case study close to the homepage preview. When both are visible, the browser can match the preview to the first linked figure on entry and return. Keep ordinary links for browsers without this enhancement. Update image dimensions with each replacement and use only approved assets stripped of personal metadata.
- The court preview uses a still from the exhibition canvas and the original photograph. The two crop positions in `src/components/Court.astro` align the rims. Check both image ratios if replacing either asset. Without JavaScript the images appear together. With reduced motion the reveal is immediate.
- The public email link is in the shared footer in `src/components/Layout.astro`.
- `src/components/Wheel.astro` models the wheel with 12 diameters and a top-to-bottom sensor scan. The first visible scan runs once, unless the visitor interacts first or prefers reduced motion. Leaving the viewport ends playback. Check both directions, manual steps and the zero-time setting when changing the model.
- The aperture, compact header and sharing fallbacks live in `src/components/HeaderTools.astro` and `src/styles.css`. Sharing uses the current page without query parameters. Local preview links only work on the same computer.
- To write another case study, follow `src/pages/counterturn.md` and link its route in the project data. For a genuine engineering note, create `src/pages/notes/` and add a Markdown file with frontmatter fields `title`, `description` and `layout: ../../components/Article.astro`. The homepage lists notes only when one exists. Use a trailing slash for internal page links.
- Replace `public/Ayodeji-Adigun.pdf` with a reviewed public résumé. Both links use that file. Update `public/share.jpg` if the introduction changes.
- The bundled fonts are DM Sans and Newsreader via Fontsource. Their OFL licenses ship with the installed packages. Photography and film belong to Ayodeji Adigun. Project imagery includes the Counterturn workbench and public pages from Shoot For Arts and Welcome to Blackhurst. Map imagery retains Mapbox and OpenStreetMap attribution.

## Deployment

The target is the account site at `https://validayo.github.io/`, served from the domain root. GitHub Pages must use GitHub Actions as its source. The workflow is manual. From Actions, choose **Deploy portfolio**, select **main** and run it after review. It checks the source, builds on Node 24 and uploads only `dist/`. Pushing a commit does not deploy the site.

If a different domain is used, set `site` in `astro.config.mjs` first. A subdirectory deployment would also require changing the root-relative links. This repository contains no production backend, analytics or API credentials.
