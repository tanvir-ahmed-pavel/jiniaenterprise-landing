import { SITE_URL } from "@/lib/seo/canonical";

export const dynamic = "force-static";

// Customer tools need no sign-in. The only thing behind a key is the blog API,
// whose static key the site owner sets on the server. This document says what
// exists and nothing more.
const body = `# auth.md

Agent access to ${SITE_URL} (Jinia Enterprise, car rental with driver in Dhaka).

## No sign-in: helping a customer

Any assistant may read the fleet and send a price or booking request for a customer who has said yes. No key, account or registration is needed.

- MCP: \`POST ${SITE_URL}/api/mcp\`
- Fleet: \`GET ${SITE_URL}/api/vehicles\`
- Booking request, with a date: \`POST ${SITE_URL}/api/bookings\`
- Price request, without a date: \`POST ${SITE_URL}/api/inquiries\`
- OpenAPI description: ${SITE_URL}/openapi/public-api.json
- How to help a customer, step by step: ${SITE_URL}/ai-assistants

## With a key: publishing blog posts

This part is only for agents that the site owner has authorized to publish.

## Registration and provisioning

There is no self-service registration and no \`POST /agent/auth\` endpoint.
The site owner provisions access by setting the \`BLOG_API_KEY\` server secret.
To request access, use the contact page: ${SITE_URL}/contact

## Supported method

One method: a static API key, sent in one of two headers.

- \`Authorization: Bearer <key>\`
- \`X-API-Key: <key>\`

No OAuth, OpenID Connect, identity assertions, verified-email, or anonymous flows are offered.

## Endpoints that require the key

- \`GET ${SITE_URL}/api/blog/posts\` lists posts
- \`POST ${SITE_URL}/api/blog/posts\` creates a post
- \`GET ${SITE_URL}/api/blog/posts/{slug}\` returns one post

Without a valid key these return \`401\`. If the server has no key configured they return \`503\`.

## Credential use

- Send the key only from server-side code or a trusted agent runtime. Never put it in a URL, a browser page, or a public repository.
- The rate limit is 10 authenticated requests per minute per running instance. Back off on \`429\`.
- To rotate, the site owner changes \`BLOG_API_KEY\` and redeploys. The old key stops working at once.

## Discovery

- API catalog: ${SITE_URL}/.well-known/api-catalog
- OpenAPI description: ${SITE_URL}/openapi/blog-api.json
- Human guide: ${SITE_URL}/docs/blog-api.md
`;

export function GET() {
  return new Response(body, {
    status: 200,
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
