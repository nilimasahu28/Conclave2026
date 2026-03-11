import Image from "next/image";
import { readdirSync } from "fs";
import { join } from "path";

function getLogoFiles(): string[] {
  try {
    const logosDir = join(process.cwd(), "public", "logos");
    return readdirSync(logosDir).filter((f) =>
      /\.(png|jpg|jpeg|svg|webp)$/i.test(f)
    );
  } catch {
    return [];
  }
}

export default function BrandLogos() {
  const logos = getLogoFiles();

  if (logos.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-6 justify-center py-4">
      {logos.map((file) => (
        <Image
          key={file}
          src={`/logos/${file}`}
          alt={file.replace(/\.[^.]+$/, "")}
          width={120}
          height={48}
          className="object-contain"
        />
      ))}
    </div>
  );
}
