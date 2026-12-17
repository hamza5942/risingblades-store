import { GET as getPublicBanner, PUT as updateBanner } from "@/app/api/banner/route";
import { requireAdminApi, startRequest } from "@/lib/api";

export async function GET(request: Request) {
  await startRequest();
  const auth = await requireAdminApi(request);
  if (auth.response) return auth.response;
  return getPublicBanner();
}
export const PUT = updateBanner;
export const POST = updateBanner;
