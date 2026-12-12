import { Suspense } from "react";
import TripDetailsClient from "./TripDetailsClient";

type TripDetailsPageProps = {
  params: Promise<{
    reference: string;
  }>;
};

export default function TripDetailsPage({
  params,
}: TripDetailsPageProps) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#fbf9f5]" />}>
      {params.then(({ reference }) => (
        <TripDetailsClient reference={reference} />
      ))}
    </Suspense>
  );
}
