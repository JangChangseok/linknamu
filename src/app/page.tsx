import { profile } from "@/data/profile";
import ProfileHeader from "@/components/ProfileHeader";
import LinkList from "@/components/LinkList";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-[440px] flex-col items-center px-6 pb-14 pt-20 sm:px-8 sm:pt-24">
      <div className="fixed right-5 top-5">
        <ThemeToggle />
      </div>

      <ProfileHeader name={profile.name} bio={profile.bio} avatar={profile.avatar} />

      <LinkList links={profile.links} />

      <footer className="mt-auto pt-16 text-[11px] font-medium uppercase tracking-[0.2em] text-stone-400 dark:text-stone-500">
        링크나무
      </footer>
    </main>
  );
}
