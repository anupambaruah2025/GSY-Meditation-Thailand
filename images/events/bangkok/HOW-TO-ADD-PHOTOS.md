# Add the Bangkok event photos

The Events gallery reads photos from this folder, named **`01.jpg`, `02.jpg`, … `18.jpg`**
(zero-padded, in order). Tiles with no matching file simply show a saffron
gradient, so the section always looks intact.

## How to supply the real photos

### Option A — Download from Google Photos (recommended)
1. Open the Bangkok album on https://photos.google.com
2. Select the photos → **⋮ menu → Download** (or Shift-click to multi-select, then download).
3. Rename them `01.jpg … 18.jpg` and drop them into this folder.
4. If you have a different number of photos, change `PHOTO_COUNT` at the top of
   `components/landing/Events.tsx` to match.

### Option B — Share a public album link
Create a **shared album** in Google Photos ("Share → Create link"), send me the
link, and I can fetch the images automatically.

## Notes
- JPG or PNG both work — just keep the `01`, `02` … naming.
- Landscape and portrait shots both fit; the gallery is masonry-style.
- Recommended: resize very large phone photos to ~1600px wide to keep the page fast.
