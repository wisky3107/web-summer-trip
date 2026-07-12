import { describe, expect, it } from "vitest";
import {
  googleMapsDirectionsEmbedUrl,
  googleMapsDirectionsUrl,
} from "@/shared/place-coords";

describe("googleMapsDirectionsEmbedUrl", () => {
  it("builds an embed directions URL from origin to destination", () => {
    const url = googleMapsDirectionsEmbedUrl(
      { lat: 11.5908, lng: 109.0207 },
      { lat: 11.7164, lng: 109.1891 },
    );

    expect(url).toContain("https://maps.google.com/maps?");
    expect(url).toContain("saddr=11.5908,109.0207");
    expect(url).toContain("daddr=11.7164,109.1891");
    expect(url).toContain("output=embed");
    expect(url).toContain("hl=vi");
  });
});

describe("googleMapsDirectionsUrl", () => {
  it("builds an open-in-maps directions link without embed", () => {
    const url = googleMapsDirectionsUrl(
      { lat: 11.5908, lng: 109.0207 },
      { lat: 11.7164, lng: 109.1891 },
    );

    expect(url).toContain("saddr=11.5908,109.0207");
    expect(url).toContain("daddr=11.7164,109.1891");
    expect(url).not.toContain("output=embed");
  });
});
