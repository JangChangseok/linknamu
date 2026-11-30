import { profile } from "@/data/profile";
import ProfileHeader from "@/components/ProfileHeader";
import LinkList from "@/components/LinkList";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-col items-center px-4 pb-16 pt-12 sm:pt-16">
      <div className="fixed right-4 top-4">
        <ThemeToggle />
      </div>

      <ProfileHeader name={profile.name} bio={profile.bio} avatar={profile.avatar} />

      <LinkList links={profile.links} />

      <footer className="mt-12 text-xs text-gray-400 dark:text-gray-600">
        링크나무
      </footer>
    </main>
  );
}
