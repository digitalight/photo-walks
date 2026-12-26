# Photo walks

A photo site with a page for every week of 2027. Add photos to a folder, and GitHub rebuilds and publishes the site for you, free, in a minute or two.

The site is at https://digitalight.github.io/photo-walks/.

## Set up your Mac (once)

```
git clone https://github.com/digitalight/photo-walks.git
brew install imagemagick exiftool
```

Open the `photo-walks` folder in VS Code and use its terminal for the steps below.

If the site ever stops publishing, look at the latest run in the repository's **Actions** tab. **Settings > Pages > Source** should be set to **GitHub Actions**.

## Each week

1. Put the photos you want to show in a folder, as JPEGs.
2. Rename any that need a caption.
3. In VS Code's terminal, run:

   ```
   ./add-walk ~/Desktop/sunday-walk
   ```

`add-walk` works out the week from the dates the photos were taken, shrinks them to 2,048 pixels, turns HEIC into JPEG and removes GPS location. It then asks for the title, place, distance and notes, and offers to put the walk on the website. Your own files aren't changed.

Run `./add-walk` with nothing after it and you can drag the folder in. Use `./add-walk 7 ~/Desktop/sunday-walk` to choose the week yourself.

### Change something later, or add longer notes

Open that week's `index.md`, edit it, then commit and push:

```
---
title: "Frost on the towpath"
place: "Tardebigge Locks, Worcestershire"
walked: "2027-01-02"
distance: "4.5 miles"
cover: "heron by the lock.jpg"
---
Notes go here, below the line. Leave a blank line between paragraphs.
```

Everything is optional. **cover** is the file name of the photo to use for the week. Leave it empty to use the first one.

### Without the helper

On github.com, open the week's folder in `content/52-walks-2027`, choose **Add file > Upload files**, then edit `index.md` with the pencil. A week appears as soon as its folder has a photo in it.

### Photos

- **Captions come from file names.** `heron by the lock.jpg` is captioned "Heron by the lock". Camera names such as `IMG_1234.jpg` get no caption.
- **Order is by file name.** Start names with a number to choose the order: `01 first light.jpg`, `02 heron.jpg`. The number isn't shown.
- **Shutter speed, aperture, ISO, camera and lens** are read from each photo. `add-walk` also finds the lens on Nikon DSLRs, which often record it only in Nikon's own private notes. Keep that information (often called metadata or EXIF) when you export. Anything the photo doesn't record, such as a fully manual lens, is left out.
- Use JPEGs. Raw files (such as Nikon NEF) need exporting as JPEG first.

### Web optimising

The site does this for you. Each time it publishes, every photo is turned upright and saved as small, medium and large AVIF copies, with a WebP copy for older devices, and each visitor's browser picks the size it needs. The originals are never put on the website.

Smaller uploads are still worthwhile, because GitHub keeps every original. `add-walk` takes care of that. Without it, export at about 2,048 pixels on the long side in sRGB.

### Location data

The website never includes the hidden GPS data in your photos. The repository is public, though, and files you upload there yourself are kept exactly as they are. Use the helper, or turn off "include location" when you export, especially for walks that start at home.

## RSS feed

People can follow new walks at `/feed.xml` on your site, and there is a link in the footer. It updates itself. Give out `https://digitalight.github.io/photo-walks/feed.xml`.

## Space

GitHub limits a published site to 1 GB and recommends keeping the repository under 1 GB too. Photos added with `add-walk` are usually well under 1 MB each, so ten a week should come to a few hundred MB a year.

## Add another project

Make a folder in `content` with an `_index.md`:

```
---
title: Canals
intro: Locks, bridges and boats.
---
```

Then add a folder of photos inside it for each set, each with its own `index.md`. It gets its own page and menu link. For another weekly project, add `weeks: 52` and `start: 2028-01-01`, and name the folders `week-01`, `week-02` and so on.

## Change the name and wording

The site name, your name and the front page text are in `hugo.toml`.

Week 1 is 1 to 7 January and week 52 is 24 to 30 December. To count from Monday 4 January instead, change `start` in `content/52-walks-2027/_index.md`.

## See it on your own computer (optional)

```
brew install hugo
hugo server
```

Then open http://localhost:1313.
