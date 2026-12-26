import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Message sent | McHenry Bros",
  robots: { index: false },
};

export default function Success() {
  return (
    <main className="container-page flex min-h-[50vh] flex-col items-start justify-center py-14">
      <h1 className="heading-1">Thank you for your message</h1>
      <p className="lead mt-4">A member of our staff will get in touch with you soon.</p>
      <Link href="./" className="btn mt-8 bg-forest text-white hover:bg-forest-light">Back to home</Link>
    </main>
  );
}
