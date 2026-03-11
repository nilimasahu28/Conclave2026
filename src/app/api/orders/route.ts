import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import type { OrderFormData } from "@/types";

export async function POST(req: NextRequest) {
  try {
    const body: OrderFormData = await req.json();
    const { businessName, ownerName, phone, city, items } = body;

    // Validate required fields
    if (!businessName?.trim() || !ownerName?.trim() || !city?.trim()) {
      return NextResponse.json(
        { error: "businessName, ownerName, and city are required" },
        { status: 400 }
      );
    }

    if (!/^\d{10}$/.test(phone)) {
      return NextResponse.json(
        { error: "Phone must be exactly 10 digits" },
        { status: 400 }
      );
    }

    // Validate quantities for interested items
    if (Array.isArray(items)) {
      for (const item of items) {
        if (item.interested) {
          if (
            item.quantity === null ||
            item.quantity === undefined ||
            !Number.isInteger(item.quantity) ||
            item.quantity < 1
          ) {
            return NextResponse.json(
              { error: "Quantity must be a positive integer for interested products" },
              { status: 400 }
            );
          }
        }
      }
    }

    const order = await prisma.order.create({
      data: {
        businessName: businessName.trim(),
        ownerName: ownerName.trim(),
        phone,
        city: city.trim(),
        items: {
          create: (items ?? []).map((item) => ({
            productId: item.productId,
            interested: item.interested,
            quantity: item.interested ? item.quantity : null,
          })),
        },
      },
    });

    return NextResponse.json({ id: order.id }, { status: 201 });
  } catch (err) {
    console.error("[POST /api/orders]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
