import { GET as getPublicWeapons, POST as createWeapon } from "@/app/api/weapons/route";
import { requireAdminApi, startRequest } from "@/lib/api";

export async function GET(request: Request) {
  await startRequest();
  const auth = await requireAdminApi(request);
  if (auth.response) return auth.response;
  return getPublicWeapons(request);
}
export const POST = createWeapon;
