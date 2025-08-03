"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  useEffect(() => {
    if (typeof window !== "undefined" && !localStorage.getItem("isSignedIn")) {
      router.push("/signin");
    }
  }, [router]);
  function handleSignOut() {
    if (typeof window !== "undefined") {
      localStorage.removeItem("isSignedIn");
    }
    router.push("/signin");
  }
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 via-purple-200 to-pink-100 text-black">
      <header className="w-full p-4 flex justify-between items-center border-b bg-white bg-opacity-80 shadow">
        <h1 className="text-2xl font-bold">Landing Page</h1>
        <nav aria-label="Main navigation">
          <ul className="flex space-x-4">
            <li><Link href="/features" className="hover:underline">Features</Link></li>
            <li><Link href="/about" className="hover:underline">About</Link></li>
            <li><Link href="/contact" className="hover:underline">Contact</Link></li>
          </ul>
        </nav>
      </header>

      <section className="flex flex-col items-center text-center px-4 py-16 max-w-2xl bg-white bg-opacity-90 rounded-xl shadow-lg transition-shadow duration-300 hover:shadow-2xl">
        <Image
          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80"
          alt="Accessible web experience"
          width={800}
          height={400}
          className="rounded-lg mb-6 object-cover w-full h-64"
          priority
        />
        <h2 className="text-4xl font-extrabold mb-4 text-gray-900 drop-shadow">Welcome to a Clean, Accessible Web Experience</h2>
        <p className="text-lg mb-6 text-gray-700">This landing page is optimized for accessibility and performance, ensuring everyone can use it effortlessly.</p>
        <Link href="#get-started" className="bg-gradient-to-r from-black via-gray-800 to-gray-900 text-white px-8 py-3 rounded-full shadow-md hover:scale-105 transition-transform focus:outline-none focus:ring-4 focus:ring-black">Get Started</Link>
      </section>

      <section id="features" className="w-full px-4 py-16 bg-gray-100">
        <h3 className="text-3xl font-bold text-center mb-8">Features</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <h4 className="text-xl font-semibold">Fast Loading</h4>
            <p>Optimized images and minimal JS for blazing-fast performance.</p>
          </div>
          <div>
            <h4 className="text-xl font-semibold">Fully Accessible</h4>
            <p>Keyboard navigation, screen reader friendly, and WCAG compliant.</p>
          </div>
          <div>
            <h4 className="text-xl font-semibold">Responsive Design</h4>
            <p>Looks great on all devices from mobile to desktop.</p>
          </div>
        </div>
      </section>

      <section id="about" className="w-full px-4 py-16">
        <h3 className="text-3xl font-bold text-center mb-8">About Us</h3>
        <p className="max-w-2xl mx-auto text-center">We prioritize building web experiences that are accessible to everyone, regardless of ability or device, ensuring inclusivity and top-notch performance.</p>
      </section>

      <section id="contact" className="w-full px-4 py-16 bg-gray-100">
        <h3 className="text-3xl font-bold text-center mb-8">Contact</h3>
        <form className="max-w-md mx-auto space-y-4 bg-white p-6 rounded-xl shadow-md">
          <div>
            <label htmlFor="name" className="block mb-1">Name</label>
            <input id="name" name="name" type="text" required autoComplete="name" className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-black" />
          </div>
          <div>
            <label htmlFor="email" className="block mb-1">Email</label>
            <input id="email" name="email" type="email" required autoComplete="email" className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-black" />
          </div>
          <div>
            <label htmlFor="message" className="block mb-1">Message</label>
            <textarea id="message" name="message" rows={4} required autoComplete="off" className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-black"></textarea>
          </div>
          <button type="submit" className="w-full bg-gradient-to-r from-black via-gray-800 to-gray-900 text-white py-2 rounded shadow hover:scale-105 transition-transform focus:outline-none focus:ring-4 focus:ring-black">Send Message</button>
        </form>
      </section>

      <footer className="w-full p-4 text-center border-t">
        <p>&copy; 2025 MySite. All rights reserved.</p>
        <button onClick={handleSignOut} className="mt-4 bg-gradient-to-r from-red-600 via-red-400 to-red-700 text-white px-4 py-2 rounded shadow hover:scale-105 transition-transform focus:outline-none focus:ring-4 focus:ring-red-600">Sign Out</button>
      </footer>
    </main>
  );
}