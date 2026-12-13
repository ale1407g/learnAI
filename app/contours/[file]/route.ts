import { chapters } from "@/lib/content";
import { contourPath } from "@/lib/contours";
export const dynamic = "force-static", dynamicParams = false;
export const generateStaticParams = () => chapters.map((c) => ({ file: `${c.n}.svg` }));
// One small drawing per chapter, shared by all its lessons. It is used as a mask, so the colour comes from the page.
export const GET = async (_: Request, { params }: { params: Promise<{ file: string }> }) =>
  new Response(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 200" preserveAspectRatio="xMidYMid slice"><path d="${contourPath(parseInt((await params).file) + 3)}" fill="none" stroke="#000"/></svg>`, { headers: { "Content-Type": "image/svg+xml" } });
