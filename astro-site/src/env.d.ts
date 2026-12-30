/// <reference types="astro/client" />

declare module "*?lossless-webp" {
  const asset: {
    src: string;
    width: number;
    height: number;
  };
  export default asset;
}
