import Image from "next/image";
import QuoteViewer from "./QuoteViewer";
import GPTquotegen from "./GPTquotegen";

export default function Home() {
  return (
    <div className="h-screen bg-gradient-to-r text-white
    from-gray-400 to-gray-600 items-center justify-center p-20">
      <QuoteViewer />
      <GPTquotegen />
    </div>
  );
}
