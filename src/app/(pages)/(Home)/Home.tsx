import HomeSearch from "@/src/components/home/homeSearch/HomeSearch";
import LatestReviews from "@/src/components/home/latestReviews/LatestReviews";
import NewBrokers from "@/src/components/home/newBrokers/NewBrokers";
import WhoWeAre from "@/src/components/home/whoWeAre/WhoWeAre";

export default function Home() {
  return (
    <>
      <div className="min-h-screen bg-gray-50 pb-10 ">
        <HomeSearch />
        <section className="mb-10 max-w-7xl mx-auto">
          <NewBrokers />
          <WhoWeAre />
          <LatestReviews />
        </section>
      </div>
    </>
  );
}
