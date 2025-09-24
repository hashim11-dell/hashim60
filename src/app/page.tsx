// app/page.tsx
import Image from "next/image";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      {/* Heading */}
      <h1 className="text-4xl font-bold mb-4 text-blue-600">
        NLP AI Project
      </h1>

      {/* Picture */}
      <Image
        src="/ai-pic3.jpeg"
        alt="NLP AI"
        width={200}
        height={200}
        className="mb-6"
      />

      {/* Intro */}
      <p className="text-lg text-gray-700 mb-6 text-center">
        Natural Language Processing (NLP) helps AI understand and process human
        language. Example: Sentiment Analysis.
      </p>

      {/* Example Section */}
      <div className="bg-white shadow-md rounded-2xl p-6 max-w-md text-center">
        <h2 className="text-2xl font-semibold mb-4 text-green-600">
          Sentiment Analysis Example
        </h2>
        <p className="text-gray-800">
          Input: <span className="font-medium">"I love learning AI with Next.js!"</span>
        </p>
        <p className="mt-2">
          Output: <span className="font-bold text-blue-600">Positive 😊</span>
        </p>
      </div>
    </main>
  );
}
