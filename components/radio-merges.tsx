import { latestRadioMerges } from "@/lib/radio-merges";

export function RadioMergeLogFallback() {
  return (
    <div className="mt-8 max-w-2xl">
      <p className="text-sm text-muted-foreground">Latest on main</p>
    </div>
  );
}

export async function RadioMergeLog() {
  const merges = await latestRadioMerges();
  if (merges.length === 0) return null;

  return (
    <div className="mt-8 max-w-2xl">
      <p className="text-sm text-muted-foreground">Latest on main</p>
      <ul>
        {merges.map((merge) => (
          <li
            key={merge.number}
            className="grid gap-1 border-t border-border py-4 sm:grid-cols-[5rem_1fr] sm:gap-4"
          >
            <p className="text-sm text-muted-foreground">{merge.mergedOn}</p>
            <a
              href={merge.href}
              className="underline decoration-border underline-offset-4 hover:decoration-foreground"
              target="_blank"
              rel="noreferrer"
            >
              {merge.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
