import { connection } from "next/server";
import { TEMPLATES } from "../../(index)/data/templates";
import { getVoteRuntime } from "../../../lib/votes/runtime";
import { publicCountsHeaders, voteError } from "../../../lib/votes/http";

export async function GET() {
  await connection();
  try {
    const counts = await getVoteRuntime().store.counts(TEMPLATES.map((item) => item.slug));
    return Response.json(counts, { headers: publicCountsHeaders });
  } catch { return voteError("Voting is temporarily unavailable.", 503); }
}
