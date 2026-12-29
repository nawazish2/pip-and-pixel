# pip-and-pixel

Hand-drawn SVG icons for React 18+ with TypeScript declarations, optional CSS motion and controlled UI states. The package ships ES modules and uses React as a peer dependency.

[Browse icons](https://pip-and-pixel.vercel.app/icons) · [Preview motion](https://pip-and-pixel.vercel.app/motion) · [Customize in Studio](https://pip-and-pixel.vercel.app/studio)

```sh
npm install pip-and-pixel
```

## Set defaults once

```tsx
import { Coffee, Heart, PipProvider } from "pip-and-pixel";

export function Toolbar() {
  return (
    <PipProvider size={20} strokeWidth={1.75} color="#3155c5">
      <Coffee aria-label="Coffee" />
      <Heart size={24} animated trigger="hover" aria-label="Favorite" />
    </PipProvider>
  );
}
```

An icon's own props override the nearest provider. Nested providers inherit unspecified settings. You can also import a single icon with `import Heart from "pip-and-pixel/icons/Heart"`.

| Prop | Default | What it controls |
| --- | --- | --- |
| `size` | `24` | Width and height, as a number or CSS length |
| `strokeWidth` | `1.75` | Line weight in the 24 × 24 viewBox |
| `color` | `currentColor` | Stroke color inherited from the surrounding text |
| `animated` | `false` | Enables CSS motion on supported drawings |
| `trigger` | `"mount"` | `"mount"` plays on mount, `"hover"` replays on pointer entry and `"always"` keeps the motion artwork active. The animation's CSS controls repetition. |

Icons forward SVG props and refs. Decorative icons are hidden from assistive technology by default. Give a meaningful standalone icon an `aria-label` or `aria-labelledby` to expose it as an image. For an icon-only button, label the button itself. Keep essential feedback available without motion or hover.

## Controlled states

Pass your application's current state to the component. For example, set `DownloadStateIcon` to `"loading"` while a request is pending and `"done"` after it succeeds. The icon renders feedback. Your code performs the download and handles errors.

| Component | Accepted states, default first |
| --- | --- |
| `BookmarkStateIcon` | `idle`, `saved` |
| `CopyStateIcon` | `idle`, `done` |
| `DownloadStateIcon` | `idle`, `loading`, `done` |
| `SyncStateIcon` | `idle`, `syncing`, `done` |
| `LikeStateIcon` | `idle`, `liked` |
| `StarStateIcon` | `idle`, `starred` |
| `PlayStateIcon` | `play`, `pause` |
| `VolumeStateIcon` | `on`, `muted` |
| `BellStateIcon` | `active`, `muted` |
| `LockStateIcon` | `locked`, `open` |
| `EyeStateIcon` | `show`, `hide` |
| `ThemeStateIcon` | `light`, `dark` |
| `MenuStateIcon` | `closed`, `open` |
| `ChevronStateIcon` | `collapsed`, `expanded` |
| `ExpandStateIcon` | `normal`, `expanded` |
| `SortStateIcon` | `asc`, `desc` |

[Try the components](https://pip-and-pixel.vercel.app/interactions) · [Report an issue](https://github.com/nawazish2/pip-and-pixel/issues) · [MIT license](https://github.com/nawazish2/pip-and-pixel/blob/main/LICENSE)
