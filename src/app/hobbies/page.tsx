import link from "next/link";
export default function About() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 p-8">
      <h1 className="text-3xl font-bold">Hobbies</h1>
      <p  className="text-lg max-w-2x1 mb-4">
        Here's some of my hobbies and interests:
        <li>Coding and programming</li> 
        <li>Bus Artist</li>
        <li>Bus Spotting</li>
        <li>Listening to music</li>
        <li>Playing video games</li>
      </p>
    </main>
  );
}
