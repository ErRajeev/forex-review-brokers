"use client";
import Button from "@/src/components/ui/button/Button";

export default function CustomerReviewButton() {
  return (
    <>
      <div className="flex justify-start mt-8">
        <Button
          name={"Show All"}
          onClick={() => {
            setTimeout(() => {
              const target = document.getElementById("all-reviews-section");
              if (target) {
                target.scrollIntoView({ behavior: "smooth" });
              }
            }, 250);
          }}
          variant="primary"
        >
          See All Reviews
        </Button>
      </div>
    </>
  );
}
