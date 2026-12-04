import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "node:crypto";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const COOKIE_NAME = "portfolio_visitor";

function getSupabase() {
    const url = process.env.SUPABASE_URL?.trim();
    const key = process.env.SUPABASE_SECRET_KEY?.trim();
  
    console.log("Supabase URL:", JSON.stringify(url));
    console.log("Secret key exists:", Boolean(key));
  
    if (!url || !key) {
      throw new Error("Missing Supabase environment variables");
    }
  
    return createClient(url, key, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });
  }

function getVisitorId(request: NextRequest) {
  const id = request.cookies.get(COOKIE_NAME)?.value;

  const validUUID =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

  return id && validUUID.test(id)
    ? id
    : randomUUID();
}

async function getLikes(visitorId: string) {
  const supabase = getSupabase();

  const [total, visitor] = await Promise.all([
    supabase
      .from("portfolio_likes")
      .select("*", {
        count: "exact",
        head: true,
      }),

    supabase
      .from("portfolio_likes")
      .select("visitor_id")
      .eq("visitor_id", visitorId)
      .maybeSingle(),
  ]);

  if (total.error) throw total.error;
  if (visitor.error) throw visitor.error;

  return {
    count: total.count ?? 0,
    liked: Boolean(visitor.data),
  };
}

function createResponse(
  data: { count: number; liked: boolean },
  visitorId: string
) {
  const response = NextResponse.json(data);

  response.headers.set("Cache-Control", "no-store");

  response.cookies.set(COOKIE_NAME, visitorId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });

  return response;
}

export async function GET(request: NextRequest) {
  try {
    const visitorId = getVisitorId(request);
    const data = await getLikes(visitorId);

    return createResponse(data, visitorId);
  } catch (error) {
    console.error("Likes GET error:", error);

    return NextResponse.json(
      { error: "Unable to load likes" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const origin = request.headers.get("origin");

    if (origin !== request.nextUrl.origin) {
      return NextResponse.json(
        { error: "Invalid origin" },
        { status: 403 }
      );
    }

    const visitorId = getVisitorId(request);
    const { liked } = await request.json();

    if (typeof liked !== "boolean") {
      return NextResponse.json(
        { error: "Invalid request" },
        { status: 400 }
      );
    }

    const supabase = getSupabase();

    const result = liked
      ? await supabase
          .from("portfolio_likes")
          .upsert(
            { visitor_id: visitorId },
            {
              onConflict: "visitor_id",
              ignoreDuplicates: true,
            }
          )
      : await supabase
          .from("portfolio_likes")
          .delete()
          .eq("visitor_id", visitorId);

    if (result.error) throw result.error;

    const data = await getLikes(visitorId);

    return createResponse(data, visitorId);
  } catch (error) {
    console.error("Likes POST error:", error);

    return NextResponse.json(
      { error: "Unable to update likes" },
      { status: 500 }
    );
  }
}