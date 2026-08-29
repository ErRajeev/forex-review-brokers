"use client";

import AvoidBrokerListCard from "./avoidBrokerListCard/AvoidBrokerListCard";
import { CompanyDetails } from "@/src/types/company";
import { useState } from "react";
import Button from "../../ui/button/Button";

interface Props {
  initialData: CompanyDetails[];
  total: number;
  perPage: number;
}

export default function AvoidBrokerList({
  initialData,
  total,
  perPage,
}: Props) {
  const [items, setItems] = useState<CompanyDetails[]>(initialData);
  const [page, setPage] = useState(1);
  const hasMore = page * perPage < total;

  const NEXT_PUBLIC_BASE_URL = process.env.NEXT_PUBLIC_BASE_URL

  const handleLoadMore = async () => {
    const nextPage = page + 1;
    const response = await (
      await fetch(`${NEXT_PUBLIC_BASE_URL}/api/v1/forex-brokers?page=${nextPage}&perPage=${perPage}`)
    ).json();
    const { data, success }: { data: CompanyDetails[]; success: boolean } =
      response;
    if (success) {
      setItems((prev) => [...prev, ...data]);
      setPage(nextPage);
    }
  };

  return (
    <div className="px-1 md:p-0">
      <header className="">
        <div className="grid grid-cols-6 gap-2 bg-[var(--color-primary)] text-white text-center">
          <div className="ps-5 md:p-4 flex justify-center items-center">
            <h1 className="text-xl font-semibold">Brokers</h1>
          </div>
          <div className="col-span-4 col-start-2 p-4">
            <p className="text-lg">Reason</p>
          </div>
          <div className="pe-5 md:p-4 flex justify-center items-center">
            <p className="text-lg">Actions</p>
          </div>
        </div>
      </header>
      <section className="space-y-4 my-4 bg-[#fcfbf3]">
        {items.map((item) => (
          <AvoidBrokerListCard key={item.id} {...item} />
        ))}
      </section>
      {hasMore && (
        <div className="flex justify-center mt-10">
          <Button onClick={handleLoadMore} variant="outline">
            Load More
          </Button>
        </div>
      )}
    </div>
  );
}
