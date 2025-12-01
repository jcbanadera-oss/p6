import Image from "next/image";
import Link from "next/link";


import { ArrowUpIcon } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <>
    
    <div className="border border-black p-3 pl">
      <Link
      href="/home"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 underline"
      >
      <Button variant="outline" className = "text-black">Home</Button>
       
      </Link>
      <Link
        href="/about"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 underline"
      >
        <Button variant="outline" className = "text-black">About</Button>
        </Link>
      <Link
      href="/contact"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 underline"
      >
       <Button variant="outline" className = "text-black">Contact</Button>
      </Link>
      <Link
      href="/hobbies"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 underline"
      >
        <Button variant="outline"className = "text-black">Hobbies</Button>
      </Link>
      <Link
      href="/education"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 underline"
      >
        <Button variant="outline"className = "text-black">Education</Button>
      </Link>
      
    </div>
     <fieldset>
      
      Welcome to my Next.js App! Click any of the links above to navigate through the pages.
      
    </fieldset>
    </>
  );
}
