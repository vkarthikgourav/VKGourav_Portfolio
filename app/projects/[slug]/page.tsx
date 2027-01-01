import { notFound } from "next/navigation";
import Preview from "../../../components/Preview";
import { projects, site } from "../../../lib/data";

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => { const { slug } = await params; return projects.find(p => p.slug === slug) ?? notFound(); };
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));
export async function generateMetadata(props: Props) { const p = await find(props); return { title: p.name, description: p.text }; }

export default async function Project(props: Props) {
  const p = await find(props);
  return <article className="py-10">
    <h1>{p.name}</h1><p className="text-xl my-4">{p.text}</p>
    <Preview slug={p.slug} color={p.color} />
    <h2 className="mt-8">How it fits together</h2>
    <ol className="list-decimal pl-5">{p.flow.map(x => <li key={x}>{x}</li>)}</ol>
    <h2 className="mt-8">Technology</h2><p>{p.stack.join(", ")}</p>
    <h2 className="mt-8">Challenges</h2><p>{p.challenge || "[Add a real problem you solved, and why you built this]"}</p>
    <h2 className="mt-8">What I learned</h2><p>{p.learned || "[Add what you learned]"}</p>
    {p.repo && <a className="btn mt-6" href={site.github + p.repo}>View on GitHub</a>}
  </article>;
}
