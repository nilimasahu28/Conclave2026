import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const password = req.headers.get("x-admin-password");
  if (password !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const orders = await prisma.order.findMany({
      include: {
        items: {
          include: { product: true },
        },
      },
      orderBy: { createdAt: "asc" },
    });

    const rows: string[] = [
      "Order ID,Business Name,Owner Name,Phone,City,Created At,SKU Code,Product Name,Interested,Quantity",
    ];

    for (const order of orders) {
      if (order.items.length === 0) {
        rows.push(
          [
            order.id,
            `"${order.businessName}"`,
            `"${order.ownerName}"`,
            order.phone,
            `"${order.city}"`,
            order.createdAt.toISOString(),
            "",
            "",
            "",
            "",
          ].join(",")
        );
      } else {
        for (const item of order.items) {
          rows.push(
            [
              order.id,
              `"${order.businessName}"`,
              `"${order.ownerName}"`,
              order.phone,
              `"${order.city}"`,
              order.createdAt.toISOString(),
              item.product.skuCode,
              `"${item.product.productName}"`,
              item.interested ? "Yes" : "No",
              item.quantity ?? "",
            ].join(",")
          );
        }
      }
    }

    const csv = rows.join("\n");
    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv",
        "Content-Disposition": `attachment; filename="conclave2026-orders-${new Date().toISOString().slice(0, 10)}.csv"`,
      },
    });
  } catch (err) {
    console.error("[GET /api/admin/export]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
