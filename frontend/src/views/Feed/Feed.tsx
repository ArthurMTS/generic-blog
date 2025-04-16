import { PostCard } from "@/components";

export function Feed() {
  return (
    <main className="bg-slate-950 px-[10rem] min-h-screen h-full">
      <section className="pt-5 flex items-center gap-2">
        <h1 className="text-3xl text-slate-200">Feed</h1>
        <button className="cursor-pointer px-2 py-1 rounded-lg border text-slate-400 hover:text-slate-200">
          Filter
        </button>
      </section>
      <ul className="py-5 flex flex-wrap items-center gap-10">
        <PostCard />
        <PostCard />
        <PostCard />
        <PostCard />
        <PostCard />
        <PostCard />
        <PostCard />
      </ul>
    </main>
  );
}
