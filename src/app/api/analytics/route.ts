import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import type { AnalyticsData } from "@/types";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const [orders, cityGroups, productGroups] = await Promise.all([
      prisma.order.findMany({
        include: {
          items: { where: { interested: true } },
        },
        orderBy: { createdAt: "desc" },
      }),
      prisma.order.groupBy({
        by: ["city"],
        _count: { id: true },
        orderBy: { _count: { id: "desc" } },
      }),
      prisma.orderItem.groupBy({
        by: ["productId"],
        where: { interested: true },
        _count: { id: true },
        _sum: { quantity: true },
      }),
    ]);

    const productIds = productGroups.map((g) => g.productId);
    const products = await prisma.product.findMany({
      where: { id: { in: productIds } },
      select: { id: true, productName: true, skuCode: true },
    });
    const productMap = Object.fromEntries(products.map((p) => [p.id, p]));

    const totalUnits = productGroups.reduce(
      (sum, g) => sum + (g._sum.quantity ?? 0),
      0
    );

    const analytics: AnalyticsData = {
      totalOrders: orders.length,
      totalDealers: orders.length,
      totalUnits,
      cityStats: cityGroups.map((g) => ({
        city: g.city,
        orderCount: g._count.id,
      })),
      productStats: productGroups.map((g) => ({
        productId: g.productId,
        productName: productMap[g.productId]?.productName ?? "Unknown",
        skuCode: productMap[g.productId]?.skuCode ?? "",
        interestedCount: g._count.id,
        totalQuantity: g._sum.quantity ?? 0,
      })),
      dealers: orders.map((o) => ({
        id: o.id,
        businessName: o.businessName,
        ownerName: o.ownerName,
        phone: o.phone,
        city: o.city,
        createdAt: o.createdAt.toISOString(),
        itemCount: o.items.length,
      })),
    };

    return NextResponse.json(analytics);
  } catch (err) {
    console.error("[GET /api/analytics]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
