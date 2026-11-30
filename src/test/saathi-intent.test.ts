import { describe, expect, it } from "vitest";
import { parseIntent } from "@/lib/saathi-content";

describe("voice/text routing", () => {
  it("routes medical sample", () => expect(parseIntent("मुझे मेडिकल मदद चाहिए").category).toBe("medical"));
  it("routes FIR sample", () => expect(parseIntent("पुलिस FIR की जानकारी").category).toBe("police"));
  it("routes free lawyer sample", () => expect(parseIntent("मुफ्त वकील चाहिए").category).toBe("legal"));
  it("routes unsure sample", () => expect(parseIntent("मुझे समझ नहीं आ रहा कहाँ जाऊँ").category).toBe("unsure"));
  it("remembers a spoken district", () => expect(parseIntent("I need a free lawyer in Lucknow")).toEqual({ category: "legal", district: "lucknow" }));
});
