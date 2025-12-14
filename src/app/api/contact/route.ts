import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const data = await request.json();
  const requiredFields = ["fullName", "phone", "disclaimer"];

  for (const field of requiredFields) {
    if (!data[field]) {
      return NextResponse.json({ error: `Missing ${field}` }, { status: 400 });
    }
  }

  console.log("Contact request received:", {
    name: data.fullName,
    phone: data.phone,
    email: data.email,
    preferredContact: data.preferredContact,
    caseType: data.caseType,
    courtDate: data.courtDate,
  });

  return NextResponse.json({ success: true });
}
