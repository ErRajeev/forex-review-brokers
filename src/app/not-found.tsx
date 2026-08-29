import Button from "@/src/components/ui/button/Button";
import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 gap-8 items-center px-6 bg-white">
      <div className="flex justify-center">
        <Image
          src="/image/404-page-not-found.png"
          alt="404 Not Found"
          width={400}
          height={300}
          className="max-w-full h-auto"
        />
      </div>
      <div className="text-center md:text-left">
        <h1 className="text-5xl font-extrabold text-slate-900 mb-4">Whoops!</h1>
        <p className="text-lg text-slate-600 mb-6">
          The page you&apos;re looking for could not be found
        </p>
        <Link href="/">
          <Button name={"Back to Home"} variant="secondary" />
        </Link>
      </div>
    </div>
  );
}
