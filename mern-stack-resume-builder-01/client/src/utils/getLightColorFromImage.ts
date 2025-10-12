// utils/getLightColorFromImage.ts

/**
 * Extracts the average light color from an image.
 *
 * @param imageUrl - The image source URL or base64 string.
 * @returns Promise<string> - Resolves with an RGB color string (e.g. "rgb(220, 210, 200)").
 */
export const getLightColorFromImage = (imageUrl: string): Promise<string> => {
  return new Promise((resolve, reject) => {
    // 1️⃣ Validate the image URL
    if (!imageUrl) return reject(new Error("Invalid image URL"));

    // 2️⃣ Create a new Image element
    const img = new Image();

    // If image is not base64, enable cross-origin for CORS-safe canvas access
    if (!imageUrl.startsWith("data:")) img.crossOrigin = "anonymous";

    // 3️⃣ Assign the image source
    img.src = imageUrl;

    // 4️⃣ When the image loads successfully
    img.onload = () => {
      // Create an in-memory canvas
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      // Ensure 2D context is available
      if (!ctx) return reject(new Error("Canvas context not available"));

      // Match canvas size to the image size
      canvas.width = img.width;
      canvas.height = img.height;

      // Draw the image on the canvas
      ctx.drawImage(img, 0, 0);

      // 5️⃣ Extract all pixel data from the canvas
      const imageData = ctx.getImageData(
        0,
        0,
        canvas.width,
        canvas.height
      ).data;

      // Initialize RGB totals
      let r = 0,
        g = 0,
        b = 0,
        count = 0;

      // 6️⃣ Loop through pixels in chunks of 4 (R, G, B, A)
      for (let i = 0; i < imageData.length; i += 4) {
        const red = imageData[i];
        const green = imageData[i + 1];
        const blue = imageData[i + 2];

        // Calculate average brightness of the pixel
        const brightness = (red + green + blue) / 3;

        // Consider only bright pixels (adjust 180 threshold as needed)
        if (brightness > 180) {
          r += red;
          g += green;
          b += blue;
          count++;
        }
      }

      // 7️⃣ Compute the average RGB color or return white if no bright pixels
      if (count === 0) {
        resolve("#ffffff");
      } else {
        const avgR = Math.round(r / count);
        const avgG = Math.round(g / count);
        const avgB = Math.round(b / count);
        resolve(`rgb(${avgR}, ${avgG}, ${avgB})`);
      }
    };

    // 8️⃣ Handle image loading errors (CORS, 404, etc.)
    img.onerror = (e) => {
      console.error("Failed to load image: ", e);
      reject(new Error("Image could not be loaded or is blocked by CORS"));
    };
  });
};
