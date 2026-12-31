"use strict";

self.onmessage = async ({ data }) => {
  const { id, bitmap, knownWhiteBackdrop, backdrop = "" } = data;
  try {
    const sampleWidth = Math.min(96, bitmap.width);
    const sampleHeight = Math.min(96, bitmap.height);
    const sampleCanvas = new OffscreenCanvas(sampleWidth, sampleHeight);
    const sampleContext = sampleCanvas.getContext("2d", { willReadFrequently: true });
    if (!sampleContext) throw new Error("Canvas is unavailable in this worker");
    sampleContext.drawImage(bitmap, 0, 0, sampleWidth, sampleHeight);
    const samplePixels = sampleContext.getImageData(0, 0, sampleWidth, sampleHeight).data;
    const isNeutral = (pixels, offset, minimum) => {
      const low = Math.min(pixels[offset], pixels[offset + 1], pixels[offset + 2]);
      const high = Math.max(pixels[offset], pixels[offset + 1], pixels[offset + 2]);
      return pixels[offset + 3] === 255 && low >= minimum && high - low <= 14;
    };
    const isBeigeBackdrop = (pixels, offset) => {
      const low = Math.min(pixels[offset], pixels[offset + 1], pixels[offset + 2]);
      const high = Math.max(pixels[offset], pixels[offset + 1], pixels[offset + 2]);
      return pixels[offset + 3] === 255 && low > 92 && pixels[offset] > pixels[offset + 2] && high - low < 85;
    };
    const isBackdrop = (pixels, offset, minimum) => backdrop === "beige" ? isBeigeBackdrop(pixels, offset) : isNeutral(pixels, offset, minimum);

    const neutralBorder = [];
    let neutralCount = 0;
    for (let step = 0; step < 32; step++) {
      const x = Math.round(step * (sampleWidth - 1) / 31);
      const y = Math.round(step * (sampleHeight - 1) / 31);
      for (const index of [x, (sampleHeight - 1) * sampleWidth + x, y * sampleWidth, y * sampleWidth + sampleWidth - 1]) {
        const offset = index * 4;
        if (isNeutral(samplePixels, offset, 205)) neutralCount++;
        if (isNeutral(samplePixels, offset, 205)) neutralBorder.push(Math.min(samplePixels[offset], samplePixels[offset + 1], samplePixels[offset + 2]));
      }
    }
    if (backdrop !== "beige" && !knownWhiteBackdrop && neutralCount < 116) {
      bitmap.close();
      self.postMessage({ id, blob: null });
      return;
    }

    neutralBorder.sort((a, b) => a - b);
    const median = neutralBorder[Math.floor(neutralBorder.length / 2)] ?? 250;
    const backgroundFloor = Math.max(205, Math.min(242, median - 12));
    const width = bitmap.width;
    const height = bitmap.height;
    const canvas = new OffscreenCanvas(width, height);
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) throw new Error("Canvas is unavailable in this worker");
    context.drawImage(bitmap, 0, 0);
    bitmap.close();
    const frame = context.getImageData(0, 0, width, height);
    const pixels = frame.data;
    const pending = new Uint32Array(width * height);
    let read = 0;
    let write = 0;

    function visit(index) {
      const offset = index * 4;
      if (!isBackdrop(pixels, offset, backgroundFloor)) return;
      pixels[offset + 3] = 0;
      pending[write++] = index;
    }

    for (let x = 0; x < width; x++) {
      visit(x);
      visit((height - 1) * width + x);
    }
    for (let y = 0; y < height; y++) {
      visit(y * width);
      visit(y * width + width - 1);
    }
    while (read < write) {
      const index = pending[read++];
      const x = index % width;
      if (x > 0) visit(index - 1);
      if (x < width - 1) visit(index + 1);
      if (index >= width) visit(index - width);
      if (index < width * (height - 1)) visit(index + width);
    }

    if (!write) {
      self.postMessage({ id, blob: null });
      return;
    }
    if (backdrop === "beige") {
      for (let pass = 0; pass < 30; pass++) {
        const fringe = [];
        for (let index = 0; index < width * height; index++) {
          const offset = index * 4;
          if (pixels[offset + 3] !== 255) continue;
          const low = Math.min(pixels[offset], pixels[offset + 1], pixels[offset + 2]);
          const high = Math.max(pixels[offset], pixels[offset + 1], pixels[offset + 2]);
          if (low <= 28 || pixels[offset] - pixels[offset + 2] <= 4 || high - low >= 70) continue;
          const x = index % width;
          const touchesClear = (x > 0 && pixels[(index - 1) * 4 + 3] === 0)
            || (x < width - 1 && pixels[(index + 1) * 4 + 3] === 0)
            || (index >= width && pixels[(index - width) * 4 + 3] === 0)
            || (index < width * (height - 1) && pixels[(index + width) * 4 + 3] === 0);
          if (touchesClear) fringe.push(index);
        }
        if (!fringe.length) break;
        fringe.forEach(index => { pixels[index * 4 + 3] = 0; });
      }
    }
    if (backdrop === "beige") {
      // Clear the enclosed backdrop shadow in the narrow gap between the
      // legs, which the perimeter flood cannot reach.
      const seedX = Math.round(width * 0.498);
      const seedY = Math.round(height * 0.48);
      const isGapShadow = (index) => {
        const offset = index * 4;
        if (pixels[offset + 3] !== 255) return false;
        const low = Math.min(pixels[offset], pixels[offset + 1], pixels[offset + 2]);
        const high = Math.max(pixels[offset], pixels[offset + 1], pixels[offset + 2]);
        return low > 18 && pixels[offset + 2] - pixels[offset] < 12 && high - low < 75;
      };
      const stack = [seedY * width + seedX];
      while (stack.length) {
        const index = stack.pop();
        const x = index % width;
        const y = Math.floor(index / width);
        if (x < width * 0.42 || x > width * 0.58 || y < height * 0.36 || y > height * 0.66) continue;
        if (!isGapShadow(index)) continue;
        pixels[index * 4 + 3] = 0;
        stack.push(index - 1, index + 1, index - width, index + width);
      }
    }
    context.putImageData(frame, 0, 0);
    const blob = await canvas.convertToBlob({ type: "image/webp", quality: 0.94 });
    self.postMessage({ id, blob });
  } catch (error) {
    bitmap?.close?.();
    self.postMessage({ id, error: error instanceof Error ? error.message : String(error) });
  }
};
