import type { LinkItem } from "@/data/profile";

type Props = {
  link: LinkItem;
  clicks?: number;
  onClick: (id: string) => void;
};

export default function LinkCard({ link, clicks, onClick }: Props) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => onClick(link.id)}
      className="group relative flex w-full items-center justify-center rounded-3xl border border-white/70 bg-white/45 px-6 py-5 shadow-[0_10px_30px_-14px_rgba(140,80,40,0.28)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-px hover:bg-white/65 hover:shadow-[0_14px_34px_-14px_rgba(140,80,40,0.36)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400/60 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[0_10px_30px_-14px_rgba(0,0,0,0.6)] dark:hover:bg-white/[0.1]"
    >
      <div className="min-w-0 px-14 text-center">
        <p className="truncate text-[17px] font-semibold tracking-tight">{link.title}</p>
        {link.description && (
          <p className="mt-1 truncate text-[15px] text-stone-500 dark:text-stone-400">
            {link.description}
          </p>
        )}
      </div>
      {typeof clicks === "number" && (
        <span className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/60 px-2.5 py-1 text-[11px] font-medium tabular-nums text-stone-500 dark:bg-white/10 dark:text-stone-400">
          {clicks.toLocaleString("ko-KR")}회
        </span>
      )}
    </a>
  );
}
