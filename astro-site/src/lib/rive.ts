import wasmUrl from "@rive-app/webgl2/rive.wasm?url";
import wasmFallbackUrl from "@rive-app/webgl2/rive_fallback.wasm?url";

/** Loads the Rive runtime with its WASM served from this site instead of a public CDN. */
export async function loadRive() {
  const rive = await import("@rive-app/webgl2");
  rive.RuntimeLoader.setWasmUrl(wasmUrl);
  rive.RuntimeLoader.setWasmFallbackUrl(wasmFallbackUrl);
  return rive;
}
