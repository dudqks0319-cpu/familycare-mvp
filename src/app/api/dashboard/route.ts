import { NextResponse } from "next/server";

import { getAuthSessionFromCookie } from "@/lib/auth-session";
import { getDashboardData } from "@/lib/familycare-db";
import { getMockDashboardData } from "@/lib/mock-dashboard-data";
import {
  PUBLIC_TEST_EMAIL,
  PUBLIC_TEST_USER_ID,
  isPublicTestMode,
} from "@/lib/public-test-mode";
import { isSupabaseConfigured } from "@/lib/supabase-rest";

const noStore = { "Cache-Control": "no-store" };

export async function GET() {
  if (isPublicTestMode()) {
    return NextResponse.json(
      {
        mode: "public-test",
        userId: PUBLIC_TEST_USER_ID,
        email: PUBLIC_TEST_EMAIL,
        generatedAt: new Date().toISOString(),
        dashboard: getMockDashboardData(),
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      },
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "서비스 설정이 완료되지 않았습니다." }, { status: 503, headers: noStore });
  }

  try {
    const session = await getAuthSessionFromCookie();
    if (!session) {
      return NextResponse.json({ error: "로그인이 필요합니다." }, { status: 401, headers: noStore });
    }
    const dashboardData = await getDashboardData(session);

    return NextResponse.json(
      {
        mode: "authenticated",
        userId: session.userId,
        email: session.email,
        generatedAt: new Date().toISOString(),
        dashboard: dashboardData,
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      },
    );
  } catch {
    return NextResponse.json(
      {
        error: "대시보드 데이터를 불러오지 못했습니다.",
      },
      {
        status: 500,
        headers: noStore,
      },
    );
  }
}

