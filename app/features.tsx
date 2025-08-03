import Link from "next/link";

export default function Features() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-white text-black">
      <h1 className="text-3xl font-bold mb-6">Features</h1>
      <p className="mb-8">Optimized images, minimal JS, accessibility, and responsive design for all devices.</p>
      <Link href="/" className="text-blue-600 hover:underline">Back to Home</Link>
    </main>
  );
}
