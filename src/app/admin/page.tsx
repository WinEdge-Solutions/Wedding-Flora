import React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";

export const metadata = {
  title: "Admin Unavailable on Static Hosting | Wedding Flora",
  robots: { index: false, follow: false },
};

export default function AdminStaticNoticePage() {
  return (
    <main className="min-h-screen bg-[#12302A] text-[#DDE6DA] flex items-center py-20">
      <Container size="narrow" className="text-center space-y-5">
        <div className="rounded-[20px] bg-[#DDE6DA] text-[#12302A] border border-[#BACAB6] p-8 sm:p-10 space-y-4">
          <p className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.2em] text-[#FF2E8A]">
            Static Firebase Spark Hosting
          </p>
          <h1 className="font-editorial font-bold text-3xl text-[#12302A]">
            Atelier Admin Requires Dynamic Server Hosting
          </h1>
          <p className="font-body-lato text-sm text-[#183932] max-w-md mx-auto leading-relaxed">
            The public Wedding Flora website is deployed as a static bundle on Firebase Spark. Content edits can be made directly in code or published via dynamic SSR hosting.
          </p>
          <div className="pt-2">
            <Button
              href="/"
              variant="primary"
              size="md"
              className="!bg-[#FF2E8A] !text-[#FFFFFF] !border-[#FF2E8A] hover:!bg-[#12302A] hover:!text-[#DDE6DA] hover:!border-[#12302A]"
            >
              Return Home
            </Button>
          </div>
          <p className="text-xs text-[#4A655D] pt-1">
            <Link href="/contact" className="underline hover:text-[#FF2E8A]">
              Go to Enquiries
            </Link>
          </p>
        </div>
      </Container>
    </main>
  );
}
