import { useRouter } from "next/router";

function Cabin() {
  // useRouter is a Next.js Pages Router hook that gives your component access to the current route and navigation methods.
  const router = useRouter();
  return <div>Cabin # {router.query.cabinId}</div>;
}

export default Cabin;
