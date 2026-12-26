# pip-and-pixel

Handcrafted 24×24 SVG icons and pure-CSS animated icons for React and Next.js. Tree-shakeable, zero runtime dependencies, MIT licensed.

## Install

```bash
npm install pip-and-pixel
```

## Usage

```tsx
import { PipProvider, Heart, Coffee } from "pip-and-pixel";

export function Example() {
  return (
    <PipProvider size={20} strokeWidth={1.75}>
      <Heart animated />
      <Coffee size={24} />
    </PipProvider>
  );
}
```

## Props

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `size` | `number \| string` | `24` | Width and height of the SVG |
| `strokeWidth` | `number \| string` | `1.75` | SVG stroke width |
| `color` | `string` | `"currentColor"` | Stroke color |
| `animated` | `boolean` | `false` | Enables pure-CSS motion on supported icons |

Icons default to `aria-hidden="true"` and automatically switch to `role="img"` when `aria-label` or `aria-labelledby` is provided.

## shadcn CLI

Install any individual icon directly into `components/icons/`:

```bash
npx shadcn@latest add https://forma-little-icons.knawazish153.chatgpt.site/r/heart.json
```

## License

MIT
