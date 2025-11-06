import { NextResponse } from "next/server";
import { addLead, getLeads, LeadRecord, toCsv } from "@/lib/leadStore";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const format = searchParams.get("format");

  const leads = await getLeads();

  if (format === "csv") {
    const csv = await toCsv(leads);
    return new NextResponse(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": "attachment; filename=leads.csv"
      }
    });
  }

  return NextResponse.json({ leads });
}

export async function POST(request: Request) {
  try {
    const { lead } = (await request.json()) as { lead: Omit<LeadRecord, "createdAt"> };
    if (!lead?.email || !lead?.name) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    const record = await addLead(lead);
    return NextResponse.json({ lead: record }, { status: 201 });
  } catch (error) {
    console.error("Failed to persist lead", error);
    return NextResponse.json({ error: "Unable to save lead" }, { status: 500 });
  }
}
