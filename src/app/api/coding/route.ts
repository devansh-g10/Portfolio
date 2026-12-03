import { connection } from "next/server";
import { getGithubActivity } from "@/lib/coding/github";

export async function GET() {
  await connection();
  return Response.json(await getGithubActivity(), { headers: { "Cache-Control": "no-store" } });
}
