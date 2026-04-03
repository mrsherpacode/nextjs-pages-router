import { getCabin } from "@/lib/data-service";
import Head from "next/head";
import CabinView from "@/components/CabinView";
// Dynamically generated
export async function getServerSideProps({ params }) {
  const cabin = await getCabin(params.cabinId);
  return {
    props: { cabin },
  };
}

function Cabin({ cabin }) {
  return (
    <>
      <Head>
        <title>Cabin #{cabin.name} </title>
      </Head>
      ;
      <div className="mx-auto mt-5">
        <CabinView cabin={cabin} />
      </div>
    </>
  );
}

export default Cabin;
