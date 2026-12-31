import { createGitHubReader } from "@keystatic/core/reader/github";
import { cookies } from "next/headers";
import keystaticConfig from "../keystatic.config";
import { splitLocale, type Lang } from "./i18n";
import { assertCover, getOtherWork, readWork, type Work } from "./work";

/**
 * Превʼю чернеток (docs/work.md, «Превʼю»). Лише на сервері.
 * Вхід — той самий, що в адмінці: токен GitHub, який Keystatic зберіг у cookie. Чи має він право запису
 * в репозиторій, питаємо в GitHub на кожен запит, тож сама наявність cookie нічого не відкриває.
 */
const owner = "ToryOstrovska";
const name = "ostrovska-design-system";

const tokenCookie = "keystatic-gh-access-token";
/** Гілка, відкрита в адмінці. За цією cookie next.config.ts веде /work/<slug> і /automation/<slug> на сторінку превʼю. */
export const branchCookie = "case-preview";

const slugPattern = "[a-z0-9]+(?:-[a-z0-9]+)*";

/** Кейс і мова з `/work/<slug>` чи `/en/automation/<slug>`, або `null`: будь-яку іншу адресу, зокрема чужий сайт, не приймаємо. */
export function caseFromPath(address: string | null): { slug: string; lang: Lang } | null {
  const { lang, path } = splitLocale(address ?? "");
  const slug = path.match(new RegExp(`^/(?:work|automation)/(${slugPattern})$`))?.[1];
  return slug ? { slug, lang } : null;
}

export type PreviewProblem = "signedOut" | "forbidden" | "noBranch" | "notFound" | "broken" | "unavailable";

const canWrite = ["ADMIN", "MAINTAIN", "WRITE"];

/** Чи має токен доступ до репозиторію, і останній коміт гілки. Репозиторій публічний, тому перевіряємо саме право запису. */
async function checkAccess(token: string | undefined, branch: string): Promise<{ sha: string } | { problem: PreviewProblem }> {
  if (!token) return { problem: "signedOut" };
  try {
    const response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `query ($owner: String!, $name: String!, $ref: String!) {
          repository(owner: $owner, name: $name) { viewerPermission ref(qualifiedName: $ref) { target { oid } } }
        }`,
        variables: { owner, name, ref: `refs/heads/${branch}` },
      }),
      cache: "no-store",
    });
    if (response.status === 401) return { problem: "signedOut" };
    if (!response.ok) return { problem: "unavailable" };

    const { data, errors } = await response.json();
    const repository = data?.repository;
    if (!repository) {
      const denied = errors?.some(({ type }: { type?: string }) => type === "NOT_FOUND" || type === "FORBIDDEN");
      return { problem: denied ? "forbidden" : "unavailable" };
    }
    if (!canWrite.includes(repository.viewerPermission)) return { problem: "forbidden" };
    const sha = repository.ref?.target?.oid;
    return sha ? { sha } : { problem: "noBranch" };
  } catch {
    return { problem: "unavailable" };
  }
}

/** Доступ людини, яка надіслала запит. Без `branch` — гілка з cookie. */
export async function getPreviewAccess(branch?: string) {
  const store = await cookies();
  const token = store.get(tokenCookie)?.value;
  const name = branch ?? store.get(branchCookie)?.value ?? "";
  return { token, branch: name, ...(await checkAccess(token, name)) };
}

/** Кейс (і чернетка) з гілки на GitHub разом з «Іншими роботами», або причина, чому його не показати. */
export async function getPreviewWork(slug: string, lang: Lang) {
  const access = await getPreviewAccess();
  if ("problem" in access) return { problem: access.problem };
  if (!caseFromPath(`/work/${slug}`)) return { problem: "notFound" as const };

  const { token, branch, sha } = access;
  const source = createGitHubReader(keystaticConfig, { repo: `${owner}/${name}`, ref: sha, token });
  try {
    const work = await readWork(slug, lang, source);
    if (!work) return { problem: "notFound" as const };
    assertCover(slug, work);
    // Інший кейс із помилкою не має ламати превʼю цього.
    const others = await getOtherWork(slug, lang, source, slug).catch(() => []);
    return {
      branch,
      work: withPreviewFiles(work, sha),
      others: others.map((other) => ({ ...other, entry: withPreviewFiles(other.entry, sha) })),
    };
  } catch (error) {
    // Напр. порожнє обовʼязкове поле (Keystatic такого запису не читає) або кейс без обкладинки.
    console.error("[preview] кейс не прочитано:", error instanceof Error ? error.message : "невідома помилка");
    return { problem: "broken" as const };
  }
}

/** Теки картинок кейсів і їхніх перекладів: `/images/work/`, `/images/work-en/`, `/images/work-de/`. */
const publicFiles = /^\/images\/(?=work(?:-en|-de)?\/)/;
const previewFiles = "/preview/files/";

/**
 * Картинка з гілки: нового файлу на сайті ще немає, доки гілку не опубліковано.
 * `.svg` у кінці — щоб `next/image` віддав файл як є: його оптимізатор не передає cookie, а результат кешує для всіх.
 * Справжній тип файлу ставить app/preview/files.
 */
const toPreviewFile = (src: string, sha: string) =>
  `${previewFiles}${sha}/${src.replace(publicFiles, "").split("/").map(encodeURIComponent).join("/")}${src.endsWith(".mp4") ? "" : ".svg"}`;

function replaceFiles<T>(value: T, sha: string): T {
  if (typeof value === "string") return (publicFiles.test(value) ? toPreviewFile(value, sha) : value) as T;
  if (Array.isArray(value)) return value.map((item) => replaceFiles(item, sha)) as T;
  if (value && Object.getPrototypeOf(value) === Object.prototype) {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, replaceFiles(item, sha)])) as T;
  }
  return value;
}

type WorkFiles = Pick<Work, "coverDesktop" | "coverPhone" | "coverScene" | "introVideo">;

function withPreviewFiles<T extends WorkFiles & Pick<Work, "content">>(work: T, sha: string): T;
function withPreviewFiles<T extends WorkFiles>(work: T, sha: string): T;
function withPreviewFiles<T extends WorkFiles & { content?: unknown }>(work: T, sha: string): T {
  // В «Інших роботах» `content` — функція: тексту там не читаємо.
  if (work.content && typeof work.content === "object") {
    const { node } = work.content as Work["content"];
    for (const child of [node, ...node.walk()]) child.attributes = replaceFiles(child.attributes, sha);
  }
  const { coverDesktop, coverPhone, coverScene, introVideo } = work;
  return { ...work, ...replaceFiles({ coverDesktop, coverPhone, coverScene, introVideo }, sha) };
}

const fileTypes: Record<string, string> = {
  avif: "image/avif",
  gif: "image/gif",
  jpeg: "image/jpeg",
  jpg: "image/jpeg",
  mp4: "video/mp4",
  png: "image/png",
  svg: "image/svg+xml",
  webp: "image/webp",
};

/** Адреса `/preview/files/<коміт>/work/<кейс>/<файл>` → файл на GitHub. Лише картинки й mp4 з теки кейсів. */
function parsePreviewFile(src: string) {
  const [, sha, rest] = src.match(/^\/preview\/files\/([0-9a-f]{40})\/(.+)$/) ?? [];
  if (!rest) return null;
  let segments: string[];
  try {
    segments = rest.replace(/\.svg$/, "").split("/").map(decodeURIComponent);
  } catch {
    return null;
  }
  const type = fileTypes[segments.at(-1)!.split(".").at(-1)!.toLowerCase()];
  if (!type || segments.some((segment) => !segment || /^\.+$|[/\\]/.test(segment))) return null;
  if (!publicFiles.test(`/images/${segments.join("/")}`)) return null;
  const path = segments.map(encodeURIComponent).join("/");
  return { type, url: `https://raw.githubusercontent.com/${owner}/${name}/${sha}/public/images/${path}` };
}

/** Файл превʼю з GitHub; `null` — адреса не з превʼю. Доступ перевіряє той, хто викликає. */
export async function fetchPreviewFile(src: string, token: string | undefined, range?: string | null) {
  const file = parsePreviewFile(src);
  if (!file || !token) return null;
  const response = await fetch(file.url, {
    headers: { Authorization: `Bearer ${token}`, ...(range ? { Range: range } : {}) },
    cache: "no-store",
  });
  return { response, type: file.type };
}

/** Початок файлу превʼю: у ньому записано розмір картинки. */
export async function readPreviewFileHead(src: string) {
  if (!src.startsWith(previewFiles)) return null;
  const token = (await cookies()).get(tokenCookie)?.value;
  const file = await fetchPreviewFile(src, token, "bytes=0-65535");
  return file?.response.ok ? Buffer.from(await file.response.arrayBuffer()) : null;
}
