import link from "next/link";
export default function About() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 p-8">
      <h1 className="text-3xl font-bold">About myself</h1>
      <p  className="text-lg max-w-2x1 mb-4">
        here's my Educationional background:
      <li>Preschool: Palangon Educational Center (2010-2011)</li>
       <li> Elementary: Tabuco Central School (2011-2017)</li>
        <li>Highschool: Rodriguez National High School (2017-2022)</li>
        <li>Senior Highschool: Genesis Colleges Inc. (2022-2024)</li>
        <li>College: Naga College Foundation, Inc. (2024-Present)</li>
      </p>
    </main>
  );
}
