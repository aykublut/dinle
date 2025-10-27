import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Image
        src="/resim.png"
        className="w-full"
        width={50}
        height={50}
        alt="resim"
      />
      <audio loop autoPlay className="w-[100%]">
        <source src="/saka.mp3" type="audio/mp3" />
        Tarayıcınız audio etiketini desteklemiyor.
      </audio>
    </div>
  );
}
