import type { APIRoute } from "astro";
import { buildProjectsRedirectHtml } from "../lib/projectsRedirect";

export const GET: APIRoute = ({ site }) =>
  new Response(buildProjectsRedirectHtml(site), {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
