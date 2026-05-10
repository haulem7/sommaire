import Image from "next/image";
import { Button } from '@/components/ui/button';
export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1>Sommaire</h1>
      <Button className="bg-slate-900 cursor-pointer hover:bg-slate-600 transition-all duration-100 rounded-2xl">Click Me</Button>  
    </div>
  );
}
