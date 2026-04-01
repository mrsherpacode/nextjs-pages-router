import Link from "next/link";
export default function Home() {
  return (
    <div>
      Hi nextjs pages router
      <div>
        <Link href="/cabins">Cabin page</Link>
      </div>
      <div>
        <Link href="/about">About page</Link>
      </div>
    </div>
  );
}
