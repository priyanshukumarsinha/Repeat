import { ApiError, uploadPicture } from "./api";

const MAX_WIDTH = 1600;
const MAX_BYTES = 500_000; // the same limit as the server

const toBlob = (canvas: HTMLCanvasElement) =>
  new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.82));

// Makes a photo small enough to load quickly. This also removes hidden details
// that phones add to photos, such as the place where one was taken.
const shrink = async (file: File) => {
  const picture = await createImageBitmap(file);
  let width = Math.min(MAX_WIDTH, picture.width);

  for (let attempt = 0; attempt < 6; attempt++) {
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(width);
    canvas.height = Math.max(1, Math.round((picture.height * width) / picture.width));
    const context = canvas.getContext("2d")!;
    context.fillStyle = "#fff"; // a see-through picture would turn black
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(picture, 0, 0, canvas.width, canvas.height);

    const blob = await toBlob(canvas);
    if (blob && blob.size <= MAX_BYTES) return blob;
    width *= 0.75;
  }
  return null;
};

export const savePicture = async (file: File) => {
  const picture = await shrink(file).catch(() => null);
  if (!picture) throw new ApiError("This file could not be read as a picture.");
  return uploadPicture(picture);
};
