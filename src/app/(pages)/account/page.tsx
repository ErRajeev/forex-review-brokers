"use client";

import Button from "@/src/components/ui/button/Button";
import { signOut } from "next-auth/react";

export default function Account() {
  return (
    <>
      <div className="container">
        <h1>Account Page</h1>
        <Button name={"Logout"} variant="danger" onClick={() => signOut()} />
      </div>
    </>
  );
}
