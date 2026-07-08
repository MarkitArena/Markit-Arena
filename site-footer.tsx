export function RankedList<T extends { rank: number; name: string }>({
  data,
  valueKey,
  valueSuffix = "",
}: {
  data: T[];
  valueKey: keyof T;
  valueSuffix?: string;
}) {
  return (
    <ol className="space-y-1">
      {data.map((item) => (
        <li
          key={item.rank}
          className="flex items-center justify-between rounded-xl px-3 py-2 hover:bg-white/[0.03]"
        >
          <div className="flex items-center gap-3">
            <span
              className={
                "flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold " +
                (item.rank === 1
                  ? "bg-accent/20 text-accent"
                  : item.rank === 2
                  ? "bg-white/10 text-foreground"
                  : item.rank === 3
                  ? "bg-accent-2/20 text-[#c4b5fd]"
                  : "text-muted")
              }
            >
              {item.rank}
            </span>
            <span className="text-sm font-medium">{item.name}</span>
          </div>
          <span className="text-sm font-semibold text-foreground">
            {String(item[valueKey])}
            {valueSuffix}
          </span>
        </li>
      ))}
    </ol>
  );
}
