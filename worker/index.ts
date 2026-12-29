interface Env {
  ASSETS: {
    fetch(request: Request): Promise<Response>;
  };
}

const AVIF_WITH_PNG_EXTENSION =
  "/images/signature-dishes/dragon-chicken.png";

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const response = await env.ASSETS.fetch(request);
    const pathname = new URL(request.url).pathname;

    // The stored Dragon Chicken file contains AVIF data despite its .png name.
    // Correct only the response MIME type so browsers decode the original photo.
    if (pathname !== AVIF_WITH_PNG_EXTENSION || !response.ok) {
      return response;
    }

    const headers = new Headers(response.headers);
    headers.set("Content-Type", "image/avif");

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  },
};
