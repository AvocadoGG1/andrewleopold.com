// The player's songs come from this public playlist (Spotify → Share → Copy link to playlist);
// its track list is read from Spotify each time the site is built.
const PLAYLIST_URL = "https://open.spotify.com/playlist/3O9s35ltzP0UYsUMgOZxKA";
const FETCH_TIMEOUT_MS = 8_000;

// Used if Spotify can't be reached during the build (the playlist as of Nov 2026).
const FALLBACK_TRACKS = [
  "2RFSog931z758TPgpKhN0h", "25KN5IFew2JifHoqx5Q7Z7", "5uKBhXUSYkwdoV4M6vfn8l", "3uS7A81hjNbb17bbRlqhYi",
  "76GlO5H5RT6g7y0gev86Nk", "6anGosAX39TdpJGNQH3H9n", "3zEN0ii6s4DHHBpnTp3RP7", "6fNhZRFEkBfgW39W3wKARJ",
  "52r99SaNd2bOUPcDcUogZ9", "1Gqpa08T7eBAvPQj9O9L2Q", "7gUpO6td4OOnu0Lf9vhcIV", "4qZHGxLhYIpq5Dsxb45BLm",
  "0COqiPhxzoWICwFCS4eZcp", "3RiPr603aXAoi4GHyXx0uy", "5JVbvCHX10U2pLa5DEqGav", "1175r6ZmkUjX8dRJLz9Ohk",
  "5tALkmrC4bRfrSDLimAzuq", "1TayNhoH7cuNwMO8F058Ei", "2yWtbIBhuwJ6GHR5X5qP4O", "51ODNNDZm21HU7wI7cccRr",
  "1U5KLauD740gADxs1pAEyh", "2CEgGE6aESpnmtfiZwYlbV", "3eOeuofLjOgjOCs7eWuvZ0", "5yDL13y5giogKs2fSNf7sj",
  "7x5xYW5W42OGPAdHUyyguy", "6sy3LkhNFjJWlaeSMNwQ62", "1i1fxkWeaMmKEB4T7zqbzK", "1Lim1Py7xBgbAkAys3AGAG",
  "056tSFlscNebcQL9MuSpOZ", "5vlEg2fT4cFWAqU5QptIpQ", "5jsw9uXEGuKyJzs0boZ1bT", "45sDIKapDyxPl307QpEAwl",
  "2i0AUcEnsDm3dsqLrFWUCq", "0W4Kpfp1w2xkY3PrV714B7", "4gbVRS8gloEluzf0GzDOFc", "6YUTL4dYpB9xZO5qExPf05",
  "59dLtGBS26x7kc0rHbaPrq", "0nrRP2bk19rLc0orkWPQk2", "2QtJA4gbwe1AcanB2p21aP", "5UqCQaDshqbIk3pkhy4Pjg",
  "60wwxj6Dd9NJlirf84wr2c", "6Tg6sBasrtMQOvFW5gyjGK", "1E2EpkWjDRXLI2E0RYJllc", "3JA9Jsuxr4xgHXEawAdCp4",
  "31yNI198llLJyOfqSHbw9B", "2UCExiqvlOv8UUvi86snDu", "0zke8Vmo0bgbPjxL3pUhqk",
];

async function fetchTracks(): Promise<string[]> {
  const id = PLAYLIST_URL.match(/playlist\/([A-Za-z0-9]+)/)?.[1];
  try {
    if (!id) throw new Error("PLAYLIST_URL has no playlist id");
    const response = await fetch(`https://open.spotify.com/embed/playlist/${id}`, {
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    if (!response.ok) throw new Error(`Spotify responded with ${response.status}`);
    const html = await response.text();
    const data = html.match(/<script id="__NEXT_DATA__"[^>]*>(.*?)<\/script>/s)?.[1] ?? "";
    const ids = [...new Set([...data.matchAll(/"uri":"spotify:track:([A-Za-z0-9]+)"/g)].map((m) => m[1]))];
    if (!ids.length) throw new Error("no tracks found in the playlist page");
    return ids;
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    console.warn(`[playlist] Using the saved track list, which may be out of date: ${reason}`);
    return FALLBACK_TRACKS;
  }
}

let tracks: Promise<string[]> | undefined;

/** The playlist's track ids, fetched once per build and shared by every page. */
export function getPlaylistTracks(): Promise<string[]> {
  return (tracks ??= fetchTracks());
}
