import wasmUrl from "@rive-app/webgl2/rive.wasm?url";
import wasmFallbackUrl from "@rive-app/webgl2/rive_fallback.wasm?url";

type RiveModule = typeof import("@rive-app/webgl2");

let rivePromise: Promise<RiveModule> | undefined;

/** Loads the Rive runtime once with its WASM served from this site instead of a public CDN. */
export function loadRive(): Promise<RiveModule> {
  if (!rivePromise) {
    rivePromise = import("@rive-app/webgl2")
      .then((rive) => {
        rive.RuntimeLoader.setWasmUrl(wasmUrl);
        rive.RuntimeLoader.setWasmFallbackUrl(wasmFallbackUrl);
        return rive;
      })
      .catch((error) => {
        rivePromise = undefined;
        throw error;
      });
  }
  return rivePromise;
}
