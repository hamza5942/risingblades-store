import { GET as getPublicCategories, POST as createCategory } from "@/app/api/categories/route";
import { requireAdminApi, startRequest } from "@/lib/api";

export async function GET(request: Request) {
  await startRequest();
  const auth = await requireAdminApi(request);
  if (auth.response) return auth.response;
  return getPublicCategories();
}
export const POST = createCategory;
