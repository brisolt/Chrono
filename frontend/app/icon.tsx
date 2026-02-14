import { readFile } from "fs/promises";
import { join } from "path";

export const size = {
    width: 32,
    height: 32,
};
export const contentType = "image/png";

export default async function Icon() {
    const logoPath = join(process.cwd(), "public", "logo.png");
    const logoBuffer = await readFile(logoPath);

    return new Response(logoBuffer, {
        headers: {
            "Content-Type": "image/png",
            "Cache-Control": "public, max-age=31536000, immutable",
        },
    });
}
