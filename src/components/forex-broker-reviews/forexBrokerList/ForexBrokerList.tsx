"use client";

import Button from "@/src/components/ui/button/Button";
import { CompanyDetails } from "@/src/types/company";
import { useState } from "react";
import BrokerListCard from "./forexBrokerListCard/ForexBrokerListCard";

interface Props {
  initialData: CompanyDetails[];
  total: number;
  perPage: number;
}

export default function ForexBrokerList({
  initialData,
  total,
  perPage,
}: Props) {
  const [items, setItems] = useState<CompanyDetails[]>(initialData);
  const [page, setPage] = useState(1);
  const hasMore = page * perPage < total;

  const handleLoadMore = async () => {
    const nextPage = page + 1;
    const response = await (
      await fetch(`/api/v1/forex-brokers?page=${nextPage}&perPage=${perPage}`)
    ).json();
    const { data, success }: { data: CompanyDetails[]; success: boolean } =
      response;
    if (success) {
      setItems((prev) => [...prev, ...data]);
      setPage(nextPage);
    }
  };

  return (
    <div className="px-2 md:px-6 mt-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {items.map((item) => (
          <BrokerListCard key={item.id} {...item} />
        ))}
      </div>
      {hasMore && (
        <div className="flex justify-center mt-6">
          <Button onClick={handleLoadMore} variant="outline">
            Load More
          </Button>
        </div>
      )}
    </div>
  );
}
