# Percy Canvas Repro

This repository reproduces a bug in how Percy handles `<canvas>` elements (as of 2025-09-25).

## Summary

When a `<canvas>` element has a CSS width exceeding that of its parent element, the correct behaviour is for the canvas to overflow its parent and be fully visible.

When Percy serialises the `<canvas>` to an image, it incorrectly resizes that image to fit inside the parent element.

For example, if we have:

```html
<div style="width: 200px">
  <canvas style="width: 300px" />
</div>
```

The browser will render the canvas as 300px wide, but Percy will render the canvas as 200px wide.

## Steps

1. `yarn install`

2. `yarn dev`

3. Open http://localhost:5173

   ![Correct screenshot](/Users/joe/workspace/tmp/percy-repro/assets/image-20250922121840193.png)

4. `export PERCY_TOKEN=...`

5. `yarn percy snapshot snapshots.yml`

6. Open the resulting Percy build

   ![Incorrect screenshot from Percy](/Users/joe/workspace/tmp/percy-repro/assets/image-20250922122119615.png)
