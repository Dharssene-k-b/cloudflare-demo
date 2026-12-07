export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (
      url.pathname === "/api/message" &&
      request.method === "GET"
    ) {
      return Response.json({
        message: env.APP_MESSAGE,
        environment: env.APP_ENV
      });
    }

    if (
      url.pathname === "/api/secret-check" &&
      request.method === "GET"
    ) {
      return Response.json({
        secretAvailable: Boolean(env.OPENAI_API_KEY)
      });
    }

    return new Response("Not Found", {
      status: 404
    });
  }
};