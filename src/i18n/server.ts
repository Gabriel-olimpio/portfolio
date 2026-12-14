import { cookies } from "next/headers";
import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE,
  isLocale,
  type Locale,
} from "./locales";

export async function obterIdioma(): Promise<Locale> {
  const valor = (await cookies()).get(LOCALE_COOKIE)?.value;
  return isLocale(valor) ? valor : DEFAULT_LOCALE;
}
