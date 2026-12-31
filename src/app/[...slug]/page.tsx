import View, { meta } from "../view";
import { pages } from "../../lib/pages.mjs";
export const generateStaticParams = () =>
  pages.slice(1).map(([s]) => ({ slug: s.split("/") }));
type Props = { params: Promise<{ slug: string[] }> };
async function index({ params }: Props) {
  const path = (await params).slug.join("/");
  return pages.findIndex(([s]) => s === path);
}
export async function generateMetadata(p: Props) {
  return meta(await index(p));
}
export default async function Page(p: Props) {
  return <View i={await index(p)} />;
}
