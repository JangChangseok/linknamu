import { MongoClient, type Db } from "mongodb";

// MONGODB_URL 을 우선 사용하고, 기존 이름 MONGODB_URI 도 지원
const uri = process.env.MONGODB_URL ?? process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB ?? "linknamu";

// 개발 모드의 핫 리로드 때마다 연결이 새로 생기지 않도록 전역에 보관
const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
};

/** 연결 주소가 없으면 null 을 반환해, DB 없이도 페이지는 동작하게 함 */
export async function getDb(): Promise<Db | null> {
  if (!uri) return null;

  if (!globalForMongo._mongoClientPromise) {
    globalForMongo._mongoClientPromise = new MongoClient(uri).connect();
  }

  const client = await globalForMongo._mongoClientPromise;
  return client.db(dbName);
}
