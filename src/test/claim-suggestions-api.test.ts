// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest";
import { handleClaimSuggestions } from "../../api/claim-suggestions";

function request(body: unknown, origin = "https://truthrx.tech") {
  return new Request("https://truthrx.tech/api/claim-suggestions", {
    method: "POST",
    headers: { "content-type": "application/json", origin, "x-real-ip": crypto.randomUUID() },
    body: JSON.stringify(body),
  });
}

describe("POST /api/claim-suggestions", () => {
  afterEach(() => vi.unstubAllGlobals());
  it("does not send selected text to a provider when no gateway key is configured", async () => {
    const response = await handleClaimSuggestions(request({ excerpt: "A sufficiently long passage of public health text that might contain a claim." }), "");
    expect(response.status).toBe(503);
    expect(await response.json()).toMatchObject({ error: "ai_not_configured" });
  });

  it("rejects cross-origin calls", async () => {
    const response = await handleClaimSuggestions(request({ excerpt: "A sufficiently long passage of public health text that might contain a claim." }, "https://example.org"), "");
    expect(response.status).toBe(403);
  });

  it("enforces a selected excerpt instead of accepting a document upload", async () => {
    const response = await handleClaimSuggestions(request({ excerpt: "too short" }), "gateway-key-not-used");
    expect(response.status).toBe(400);
    expect(await response.json()).toMatchObject({ error: "invalid_excerpt" });
  });

  it("sends only the selected excerpt to Gateway and returns suggestions without a verdict", async () => {
    const gateway = vi.fn().mockResolvedValue(Response.json({ choices: [{ message: { content: JSON.stringify({ claims: ["Vitamin A prevents maternal complications.", "The study included 400 participants.", "A questionable long claim" ] }) } }] }));
    vi.stubGlobal("fetch", gateway);
    const excerpt = "The report states that Vitamin A prevents maternal complications. It also describes a study of 400 participants.";
    const response = await handleClaimSuggestions(request({ excerpt }), "server-only-test-key");
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({ suggestions: ["Vitamin A prevents maternal complications.", "The study included 400 participants.", "A questionable long claim"] });
    expect(gateway).toHaveBeenCalledWith("https://ai-gateway.vercel.sh/v1/chat/completions", expect.objectContaining({
      method: "POST", headers: expect.objectContaining({ Authorization: "Bearer server-only-test-key" }),
    }));
    const requestBody = JSON.parse(gateway.mock.calls[0][1].body as string);
    expect(requestBody.messages[1].content).toBe(excerpt);
    expect(JSON.stringify(requestBody)).not.toContain("PDF bytes");
  });
});
