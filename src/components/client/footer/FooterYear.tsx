"use client";

export default function FooterYear() {
  const getYear = new Date().getFullYear();
  return (
    <>
      <div className="sm:text-center text-xs">
        © {getYear} Qbotic Info Technologies, Inc. All rights reserved.
      </div>
    </>
  );
}
