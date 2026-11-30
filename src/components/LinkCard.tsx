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
      className="group flex w-full items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white px-5 py-4 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-md active:translate-y-0 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-emerald-500"
    >
      <div className="min-w-0">
        <p className="truncate font-semibold">{link.title}</p>
        {link.description && (
          <p className="truncate text-sm text-gray-500 dark:text-gray-400">
            {link.description}
          </p>
        )}
      </div>
      {typeof clicks === "number" && (
        <span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
          {clicks.toLocaleString("ko-KR")}회
        </span>
      )}
    </a>
  );
}
