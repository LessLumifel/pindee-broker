import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { nanoid } from "nanoid";

const PRIVATE_STORAGE_ROOT = path.join(process.cwd(), "storage", "private");

const allowedImageMimeTypes = ["image/jpeg", "image/png", "image/webp"];
const allowedDocumentMimeTypes = [
  ...allowedImageMimeTypes,
  "application/pdf",
];

export const uploadMimeTypes = {
  image: allowedImageMimeTypes,
  document: allowedDocumentMimeTypes,
};

export async function savePrivateUpload(
  file: File,
  folder: string,
  allowedTypes: string[],
  maxSizeInMb: number
) {
  if (!(file instanceof File) || file.size === 0) {
    throw new Error("กรุณาแนบไฟล์");
  }

  if (!allowedTypes.includes(file.type)) {
    throw new Error("ประเภทไฟล์ไม่ถูกต้อง");
  }

  const maxSize = maxSizeInMb * 1024 * 1024;
  if (file.size > maxSize) {
    throw new Error(`ไฟล์ต้องมีขนาดไม่เกิน ${maxSizeInMb} MB`);
  }

  const extension = file.name.includes(".")
    ? file.name.slice(file.name.lastIndexOf("."))
    : "";
  const fileName = `${Date.now()}-${nanoid(10)}${extension}`;
  const folderPath = path.join(PRIVATE_STORAGE_ROOT, folder);
  const absolutePath = path.join(folderPath, fileName);

  await mkdir(folderPath, { recursive: true });
  const buffer = Buffer.from(await file.arrayBuffer());
  await writeFile(absolutePath, buffer);

  return path.posix.join(folder, fileName);
}

export async function readPrivateUpload(relativePath: string) {
  const normalized = path.normalize(relativePath).replace(/^(\.\.(\/|\\|$))+/, "");
  const absolutePath = path.join(PRIVATE_STORAGE_ROOT, normalized);

  if (!absolutePath.startsWith(PRIVATE_STORAGE_ROOT)) {
    throw new Error("Invalid file path");
  }

  return readFile(absolutePath);
}

export function createPrivateFileUrl(relativePath: string) {
  return `/api/admin/files/${relativePath
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/")}`;
}

export function inferMimeType(fileName: string) {
  if (fileName.endsWith(".pdf")) {
    return "application/pdf";
  }
  if (fileName.endsWith(".png")) {
    return "image/png";
  }
  if (fileName.endsWith(".webp")) {
    return "image/webp";
  }

  return "image/jpeg";
}
