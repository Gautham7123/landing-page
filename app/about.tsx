import Link from "next/link";

export default function About() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-white text-black">
      <h1 className="text-3xl font-bold mb-6">About Us</h1>
      <p className="mb-8">We build accessible, inclusive, and high-performance web experiences for everyone.</p>
      <Link href="/" className="text-blue-600 hover:underline">Back to Home</Link>
    </main>
  );
}
