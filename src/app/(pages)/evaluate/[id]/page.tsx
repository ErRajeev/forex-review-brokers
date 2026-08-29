import CompanyNameNavbar from "@/src/components/evaluate/companyNameNavbar/CompanyNameNavbar";
import CreateReview from "@/src/components/evaluate/createReview/CreateReview";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function WriteReview({ params }: Props) {
  const companyUrl = (await params).id;

  return (
    <>
      <CompanyNameNavbar companyUrl={companyUrl} />
      <div className="flex justify-center px-4 sm:px-6 md:px-8 py-5 bg-amber-50">
        <div className="w-full max-w-2xl">
          <CreateReview companyUrl={companyUrl} />
        </div>
      </div>
    </>
  );
}
