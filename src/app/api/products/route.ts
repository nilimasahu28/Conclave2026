import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

function isAuthorized(req: NextRequest): boolean {
  const password = req.headers.get("x-admin-password");
  return password === process.env.ADMIN_PASSWORD;
}

export async function GET() {
  try {
    const products = await prisma.product.findMany({
      orderBy: { createdAt: "asc" },
      select: {
        id: true,
        skuCode: true,
        productName: true,
        imageUrl: true,
        createdAt: true,
      },
    });
    return NextResponse.json(products);
  } catch (err) {
    console.error("[GET /api/products]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await req.json();
    const { skuCode, productName, imageUrl } = body;

    if (!skuCode?.trim() || !productName?.trim()) {
      return NextResponse.json(
        { error: "skuCode and productName are required" },
        { status: 400 }
      );
    }

    const product = await prisma.product.create({
      data: {
        skuCode: skuCode.trim().toUpperCase(),
        productName: productName.trim().toUpperCase(),
        imageUrl: imageUrl ?? null,
      },
    });
    return NextResponse.json(product, { status: 201 });
  } catch (err: unknown) {
    if (
      typeof err === "object" &&
      err !== null &&
      "code" in err &&
      (err as { code: string }).code === "P2002"
    ) {
      return NextResponse.json({ error: "SKU code already exists" }, { status: 409 });
    }
    console.error("[POST /api/products]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
