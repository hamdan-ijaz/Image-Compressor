# Image Compressor

A simple Node.js script that bulk-compresses images using [Sharp](https://sharp.pixelplumbing.com/). It reads every image from the `images` folder, resizes and converts it to `.webp`, and saves the result in the `output` folder.

## How it works

1. **Input** — Put the images you want to compress inside the `images` folder.
2. **Processing** — Running the script (`index.js`) does the following for each file:
   - Reads the image with Sharp.
   - Resizes it so its width is at most `1200px` (images smaller than that are left as-is, since `withoutEnlargement` is set).
   - Converts it to the `.webp` format with `quality: 75` (a good balance between file size and visual quality) and `effort: 6` (how hard Sharp tries to compress — higher is smaller output but slower).
   - Saves the compressed file into the `output` folder, using the original file name with a `.webp` extension.
3. **Output** — Compressed images appear in the `output` folder, ready to use (e.g., on a website, in an app, etc.).

If an image fails to process (e.g., unsupported format or corrupted file), the script logs an error for that file and continues with the rest.

## Usage

```bash
# 1. Install dependencies
npm install

# 2. Add your images to the "images" folder

# 3. Run the compressor
npm start
```

## Why compress images?

Compressed `.webp` images are much smaller than typical `.jpg`/`.png` files at similar visual quality, which means faster page loads, less bandwidth usage, and better performance — especially useful for websites and apps.

## Requirements

- [Node.js](https://nodejs.org/) (v18 or newer recommended)

## Packages Used

| Package | Type | Purpose |
|---|---|---|
| [`sharp`](https://www.npmjs.com/package/sharp) | npm dependency | Image resizing and `.webp` conversion/compression |
| `fs` | Node.js built-in | Reading the `images` folder and creating the `output` folder |
| `path` | Node.js built-in | Building file paths and extracting file names/extensions |

`fs` and `path` come built into Node.js, so only `sharp` needs to be installed — running `npm install` handles that automatically using the `package.json` in this repo.
