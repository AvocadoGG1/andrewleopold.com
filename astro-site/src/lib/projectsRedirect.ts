export const PROJECTS_REDIRECT_DESTINATION = "/#selected-projects";
export const PROJECTS_REDIRECT_CANONICAL_URL = "https://andrewleopold.com/";
export const PROJECTS_REDIRECT_TITLE = "Projects — Andrew Garcia Leopold";

export function getProjectsCanonicalUrl(site?: URL | string): string {
  return new URL("/", site ?? PROJECTS_REDIRECT_CANONICAL_URL).toString();
}

export function buildProjectsRedirectHtml(site?: URL | string): string {
  const canonicalUrl = getProjectsCanonicalUrl(site);

  return [
    "<!doctype html>",
    '<html lang="en">',
    "  <head>",
    '    <meta charset="UTF-8" />',
    '    <meta name="robots" content="noindex" />',
    `    <meta http-equiv="refresh" content="0;url=${PROJECTS_REDIRECT_DESTINATION}" />`,
    `    <link rel="canonical" href="${canonicalUrl}" />`,
    `    <title>${PROJECTS_REDIRECT_TITLE}</title>`,
    "  </head>",
    "  <body>",
    `    <p>Projects moved to the <a href="${PROJECTS_REDIRECT_DESTINATION}">home page</a>.</p>`,
    `    <script>window.location.replace(${JSON.stringify(PROJECTS_REDIRECT_DESTINATION)});</script>`,
    "  </body>",
    "</html>",
    "",
  ].join("\n");
}
