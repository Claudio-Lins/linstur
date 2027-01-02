// app/api/admin/upload/route.ts
import { NextRequest, NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/auth-guard";
import { uploadMediaFile, type MediaFolder } from "@/lib/storage";

// ALTERAÇÃO (02/01/2027): permite upload na pasta "car" (fotos do carro)
const ALLOWED_FOLDERS = new Set<MediaFolder>(["hero", "tours", "stops", "car"]);
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    await requireAdminSession();

    const formData = await request.formData();
    const file = formData.get("file");
    const folderRaw = String(formData.get("folder") ?? "tours");
    const folder: MediaFolder = ALLOWED_FOLDERS.has(folderRaw as MediaFolder)
      ? (folderRaw as MediaFolder)
      : "tours";

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    if (!file.type.startsWith("image/")) {
      return NextResponse.json(
        { error: "Only image files are allowed" },
        { status: 400 },
      );
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json(
        { error: "File exceeds 5MB limit" },
        { status: 400 },
      );
    }

    const result = await uploadMediaFile(file, folder, file.name);
    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Upload error";
    if (message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (message === "FORBIDDEN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
    console.error("[POST /api/admin/upload] Error:", error);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
