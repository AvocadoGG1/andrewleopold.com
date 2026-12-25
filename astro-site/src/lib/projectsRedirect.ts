const DESTINATION = "/projects/";

/** /projects.html is an old address; send it to the projects page. */
export function buildProjectsRedirectHtml(site?: URL | string): string {
  const canonicalUrl = new URL(DESTINATION, site ?? "https://andrewleopold.com/").toString();

  return [
    "<!doctype html>",
    '<html lang="en">',
    "  <head>",
    '    <meta charset="UTF-8" />',
    '    <meta name="robots" content="noindex" />',
    `    <meta http-equiv="refresh" content="0;url=${DESTINATION}" />`,
    `    <link rel="canonical" href="${canonicalUrl}" />`,
    "    <title>Projects — Andrew Garcia Leopold</title>",
    "  </head>",
    "  <body>",
    `    <p>This page moved to <a href="${DESTINATION}">Projects</a>.</p>`,
    `    <script>window.location.replace(${JSON.stringify(DESTINATION)});</script>`,
    "  </body>",
    "</html>",
    "",
  ].join("\n");
}
