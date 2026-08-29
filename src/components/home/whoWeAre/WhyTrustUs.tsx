export interface WhyTrustUsDataType {
  id: number;
  title: string;
  imageUrl: string;
  imageAlt: string;
  description: string;
}

export default function WhyTrustUs() {
  const WhyTrustUsData: WhyTrustUsDataType[] = [
    {
      id: 1,
      title: "Verified Reviews",
      imageUrl: "/image/ExpertAnalysisco.png",
      imageAlt: "Verified Reviews",
      description:
        "Every review is verified by our moderation team to ensure authenticity and relevance.",
    },
    {
      id: 2,
      title: "Transparent & Unbiased",
      imageUrl: "/image/transparentandunbaoised.png",
      imageAlt: "Transparent & Unbiased",
      description:
        "Our reviews are based solely on real-world experience — no paid promotions.",
    },
    {
      id: 3,
      title: "Expert Analysis",
      imageUrl: "/image/verifiedreviews.png",
      imageAlt: "Expert Analysis",
      description:
        "Our financial analysts dissect broker tools and platforms to help you make informed decisions.",
    },
  ];

  return (
    <section className="bg-white py-12 px-6 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-slate-800 mb-10">Why Trust Us</h2>
      <div className="grid gap-6 md:grid-cols-3 text-left">
        {WhyTrustUsData.map((data) => (
          <WhyTrustUsCard key={data.id} data={data} />
        ))}
      </div>
    </section>
  );
}

export const WhyTrustUsCard = ({ data }: { data: WhyTrustUsDataType }) => {
  return (
    <div
      className="rounded-xl overflow-hidden shadow-md relative h-64 bg-cover bg-center"
      style={{
        backgroundImage: `url('${data.imageUrl}')`,
      }}
    >
      <div className="absolute inset-0 bg-black/50  p-6 text-white flex flex-col justify-end">
        <h3 className="text-xl font-semibold mb-2">{data.title}</h3>
        <p className="text-sm">{data.description}</p>
      </div>
    </div>
  );
};
