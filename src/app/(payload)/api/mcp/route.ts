import { getPayload } from "payload";
import config from "@payload-config";
import { handleRentalMcp } from "@/cms/rental-mcp";

export function POST(request: Request) {
  return handleRentalMcp(request, () => getPayload({ config }));
}
