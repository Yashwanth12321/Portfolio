import Image from "next/image";

export function Hero() {
  return (
    <div className="flex flex-col items-center justify-center pt-10 ">
      <div>
        <Image className="rounded-full w-20" src="/seneca.png" alt="seneca" width={40} height={40} />
      </div>
      <div className="flex flex-col items-center">
        <h1 className="text-3xl">Yashwanth Napa</h1>
        <p className="text-xl">Engineer</p>

        <div className="flex items-center space-x-4 mt-4">
          <div className="text-xl sm:text-2xl md:text-3xl font-bold flex items-center flex-[1]">
            <h4>I like</h4>
          </div>
          <div className="flex flex-col gap-2 flex-[5] sm:text-sm md:text-lg lg:text-lg text-gray-400">
            <p>Building stuff that is useful or fun</p>
            <p>Exploring web dev, AI/ML, security, game dev, and more</p>
            <p>Reading books</p>
          </div>
        </div>
      </div>
    </div>
  );
}
