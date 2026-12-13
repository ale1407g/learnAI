import Link from "next/link";
export default function NotFound() {
  return <div className="wrap missing"><h1>This page doesn&apos;t exist</h1><p>The address may be wrong. All the topics are listed by chapter.</p><Link className="btn" href="/#chapters">See the chapters</Link></div>;
}
