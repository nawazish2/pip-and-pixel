# Forma 0.6 · Public preview

A public preview of an icon library in progress. Licensing is undecided. No reuse license has been granted yet.

Home, Heart, Bookmark, Notification, Search, Folder, Coffee, Camera, Download and Settings form the signature set. Notification replaces Bell.

The signature pack pairs each Static file with a Motion file of the same name. The full collection organizes 50 static drawings by category and puts all 13 animated variants in Motion. The full project also includes index.html, an offline gallery with search, stroke and color controls, and size comparisons in Design notes.

## Drawing rules

Use a 24 × 24 viewBox, 1.75-unit strokes, round caps and joins. Let a horizontal edge rise by about one unit over ten when it helps the silhouette. Check the result at 16, 20 and 24 pixels. Keep the resting shape recognizable with motion disabled.

## Local experiments

Drag a static SVG into your design editor. To preview motion on a web page, place this beside the Motion folder.

```html
<button aria-label="Save for later">
  <img src="Motion/bookmark.svg" width="20" height="20" alt="">
</button>
```

Motion SVGs play once on load and honor reduced motion. To inherit text color or trigger an animation at a specific moment, insert the inline SVG at that moment. The gallery exports custom color and weight per icon. Download set always provides the default files.

Try comparing the camera lens and the space beneath the coffee cup at 16 px. Which detail would you simplify first?

## Microinteractions

Open the three standalone files in Interactions in a browser. Like toggles in memory. Save stores a boolean in local storage under forma:save-demo:v1 when available. Copy SVG writes the Camera icon to the clipboard on click and offers manual copying when access is unavailable. Each control supports keyboard activation and reduced motion. These are local demonstrations, with no backend or user accounts.
