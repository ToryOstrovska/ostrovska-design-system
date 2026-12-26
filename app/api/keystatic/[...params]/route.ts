import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../keystatic.config";

const closed = async () => new Response("Not Found", { status: 404 });

/** Секрети GitHub App: лише на сервері, у Vercel → Environment Variables. Сюди потрапляє тільки «є» чи «немає». */
const hasGitHubKeys = Boolean(
  process.env.KEYSTATIC_GITHUB_CLIENT_ID &&
    process.env.KEYSTATIC_GITHUB_CLIENT_SECRET &&
    process.env.KEYSTATIC_SECRET,
);

/**
 * API адмінки. У розробці відкритий завжди: у режимі local він читає файли, у GitHub без ключів веде на створення App.
 * У продакшені — лише в режимі GitHub і з усіма трьома ключами: тоді вхід перевіряє GitHub. Інакше 404:
 * режим local входу не має, а без ключів Keystatic зупинив би збірку помилкою.
 */
const isOpen = process.env.NODE_ENV === "development" || (config.storage.kind === "github" && hasGitHubKeys);

export const { GET, POST } = isOpen ? makeRouteHandler({ config }) : { GET: closed, POST: closed };
