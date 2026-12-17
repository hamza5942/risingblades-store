import { DELETE as deleteWeapon, GET as getWeapon, PUT as updateWeapon } from "@/app/api/weapons/[slug]/route";
import { requireAdminApi, startRequest } from "@/lib/api";
type Context = { params: Promise<{ id: string }> };
export async function GET(request: Request, context: Context) {
  await startRequest();
  const auth = await requireAdminApi(request);
  if (auth.response) return auth.response;
  const { id } = await context.params;
  return getWeapon(request, { params: Promise.resolve({ slug: id }) });
}
export async function PUT(request: Request, context: Context) {
  const { id } = await context.params;
  return updateWeapon(request, { params: Promise.resolve({ slug: id }) });
}
export async function DELETE(request: Request, context: Context) {
  const { id } = await context.params;
  return deleteWeapon(request, { params: Promise.resolve({ slug: id }) });
}
export const PATCH = PUT;
