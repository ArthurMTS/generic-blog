import { useState } from "react";

import { Button, PostCard, PostForm } from "@/components";
import PlusIcon from "@/assets/plus.svg";
import ChevronsUpIcon from "@/assets/chevrons-up.svg";

export function Feed() {
  const [open, setOpen] = useState(false);

  const onCreatePostPopUpButtonClick = () => {
    setOpen(true);
  };
  const onArrowUpButtonClick = () => {

  };

  return (
    <main className="bg-slate-950 px-[10rem] min-h-screen h-full relative">
      <section className="pt-5 flex items-center gap-2">
        <h1 id="feed" className="text-3xl text-slate-200">Feed</h1>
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
      <PostForm open={open} setOpen={setOpen} />
      <Button className="rounded-full fixed top-10 right-10" onClick={onCreatePostPopUpButtonClick}>
        <img src={PlusIcon} alt="Plus Icon" />
      </Button>
      <a className="p-2 rounded bg-indigo-500 text-lg font-bold text-white cursor-pointer hover:bg-indigo-700 rounded-full fixed bottom-10 right-10" href="#feed">
        <img src={ChevronsUpIcon} alt="Arrow up Icon" />
      </a>
    </main>
  );
}
