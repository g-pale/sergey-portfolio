import { cookies } from "next/headers";
import HomePage from "@/components/home-page";
import { LANG_COOKIE, DEFAULT_LANG, parseLang } from "@/lib/lang";

export default async function Page() {
  const cookieStore = await cookies();
  const initialLang = parseLang(
    cookieStore.get(LANG_COOKIE)?.value ?? DEFAULT_LANG,
  );

  return <HomePage initialLang={initialLang} />;
}
