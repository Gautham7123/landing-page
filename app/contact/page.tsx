import Link from "next/link";

export default function Contact() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-white text-black">
      <h1 className="text-3xl font-bold mb-6">Contact</h1>
      <p className="mb-8">Reach out to us for more information or to start your accessible web project.</p>
      <Link href="/" className="text-blue-600 hover:underline">Back to Home</Link>
    </main>
  );
}
