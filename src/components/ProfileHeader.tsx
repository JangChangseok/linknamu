import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  avatar: string;
};

export default function ProfileHeader({ name, bio, avatar }: Props) {
  return (
    <section className="flex flex-col items-center text-center">
      {/* 흰 테두리 + 따뜻한 그림자로 살짝 떠 있는 입체감 */}
      <div className="rounded-full bg-gradient-to-b from-white to-white/40 p-1 shadow-[0_18px_40px_-16px_rgba(140,80,40,0.45),0_2px_6px_rgba(140,80,40,0.08)] dark:from-white/20 dark:to-white/5 dark:shadow-[0_18px_40px_-16px_rgba(0,0,0,0.7)]">
        <Image
          src={avatar}
          alt={`${name} 프로필 사진`}
          width={112}
          height={112}
          priority
          unoptimized
          className="h-28 w-28 rounded-full object-cover object-top"
        />
      </div>
      <h1 className="mt-6 text-2xl font-semibold tracking-tight">{name}</h1>
      <p className="mt-2 text-[15px] text-stone-500 dark:text-stone-400">{bio}</p>
    </section>
  );
}
