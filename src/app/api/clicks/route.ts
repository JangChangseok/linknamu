import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
import { profile } from "@/data/profile";

export const dynamic = "force-dynamic";

type ClickDoc = { _id: string; count: number };

const COLLECTION = "clicks";
const validIds = new Set(profile.links.map((link) => link.id));

/** 링크별 클릭 수 조회 */
export async function GET() {
  try {
    const db = await getDb();
    if (!db) {
      // DB 미설정: 에러 대신 "집계 꺼짐"으로 응답해 클라이언트가 기록을 건너뛰게 함
      return NextResponse.json({ enabled: false, counts: null });
    }

    const docs = await db.collection<ClickDoc>(COLLECTION).find().toArray();
    const counts: Record<string, number> = {};
    for (const doc of docs) counts[doc._id] = doc.count;

    return NextResponse.json({ enabled: true, counts });
  } catch (error) {
    console.error("[GET /api/clicks]", error);
    return NextResponse.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}

/** 링크 클릭 1회 기록 */
export async function POST(request: Request) {
  let id: unknown;
  try {
    ({ id } = await request.json());
  } catch {
    return NextResponse.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  // 등록된 링크 ID만 허용해 임의 문서가 쌓이지 않도록 함
  if (typeof id !== "string" || !validIds.has(id)) {
    return NextResponse.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  try {
    const db = await getDb();
    if (!db) {
      return NextResponse.json({ error: "DB가 설정되지 않았습니다." }, { status: 503 });
    }

    await db
      .collection<ClickDoc>(COLLECTION)
      .updateOne({ _id: id }, { $inc: { count: 1 } }, { upsert: true });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[POST /api/clicks]", error);
    return NextResponse.json({ error: "클릭을 기록하지 못했습니다." }, { status: 500 });
  }
}
