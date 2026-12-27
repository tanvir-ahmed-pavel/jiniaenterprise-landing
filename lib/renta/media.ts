/**
 * Pictures in Renta's own media library live on the same server as its API. Their addresses are written with whatever
 * name that server had when it was set up, so after it moved they can point at a name that no longer answers. This
 * reads the API's answers with every media address on the server we are talking to.
 */
export function mediaOnApiHost(body: string, baseUrl: string): string {
  const origin = new URL(baseUrl).origin;
  return body.replace(/https?:(\\?\/)\1[^\s"'<>\\/]+(?=\\?\/storage\\?\/store\\?\/)/g, (_, slash: string) =>
    slash === "/" ? origin : origin.replace(/\//g, slash),
  );
}

/** `fetch` for the store's reads, with media addresses put right. */
export function storeFetch(baseUrl: string): typeof fetch {
  return async (input, init) => {
    const res = await fetch(input, init);
    const type = res.headers.get("content-type") ?? "";
    if (!res.ok || res.status === 204 || !/json|xml|text/.test(type)) return res;
    const headers = new Headers(res.headers);
    headers.delete("content-encoding");
    headers.delete("content-length");
    return new Response(mediaOnApiHost(await res.text(), baseUrl), { status: res.status, statusText: res.statusText, headers });
  };
}
