export default function HomePage() {
  return (
    <section className="bg-white rounded-2xl shadow-lg p-10 text-center border border-blue-100">
      <h1 className="text-4xl mb-4 text-blue-600">Welcome to My Portfolio</h1>
      <p className="text-gray-600 mb-6">
        A simple, clean portfolio made with Next.js 15 & Tailwind CSS.
      </p>
      <img
        src="khurram.jpg"
        alt="Portfolio Preview"
        className="mx-auto rounded-lg shadow-md border-4 border-pink-300"width={100} height={100}
      />
    </section>
  );
