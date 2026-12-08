import { readingArticle, readingBlogParams } from "../../../_reading/article";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
    return readingBlogParams();
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }): Promise<Response> {
    return readingArticle("expert", (await params).slug);
}
