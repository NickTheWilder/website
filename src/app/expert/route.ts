import { readingIndex } from "../_reading";

export const dynamic = "force-static";

export function GET(): Response {
    return readingIndex("expert");
}
