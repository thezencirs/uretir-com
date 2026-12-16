import { wellnessResponse } from "../../lib/wellness-page";

export const dynamic = "force-static";

export function GET() {
  return wellnessResponse("fitness");
}

