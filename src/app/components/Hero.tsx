import Image from "next/image";

export default function Hero() {
  return (
    <section className="pt-32 pb-24 bg-linear-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold">
            Hi, I’m <span className="text-blue-600">Your Name</span>
          </h2>
          <p className="mt-4 text-gray-600 text-lg">
            Frontend Developer building modern web applications using
            React & Next.js.
          </p>
        </div>

        <Image
          src="/profile.png"
          alt="Profile"
          width={300}
          height={300}
          className="rounded-full shadow-lg"
        />
      </div>
    </section>
  );
}