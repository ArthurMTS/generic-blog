import { Comment, Tag } from "@/components";
import SendIcon from "@/assets/send.svg";
import CloseIcon from "@/assets/x.svg";

interface PostProps {
  open: boolean;
  setOpen: (value: boolean) => void;
}

export function Post({ open, setOpen }: PostProps) {
  const onClosePost = () => {
    setOpen(false);
  };

  return (
    <section
      className={`bg-transparent w-full h-full fixed top-0 left-0 items-center justify-center cursor-pointer ${
        open ? "flex" : "hidden"
      }`}
      onClick={onClosePost}
    >
      <div className="bg-slate-900 w-4/5 h-4/5 relative rounded-xl px-10 border-1 border-slate-400 cursor-default py-5 flex gap-2">
        <div>
          <strong className="text-3xl text-slate-100">Title</strong>
          <ul className="flex flex-wrap items-center gap-1 mt-2">
            <Tag>Java</Tag>
            <Tag>Backend</Tag>
            <Tag>Advice</Tag>
          </ul>
          <p className="text-slate-400 pt-1">
            By{" "}
            <a className="hover:text-slate-200" href="#">
              @AuthorName
            </a>
          </p>
          <p className="text-lg text-slate-200 text-justify px-4 my-5 h-64 overflow-scroll">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
            culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum
            dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua. Ut enim ad minim
            veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex
            ea commodo consequat. Duis aute irure dolor in reprehenderit in
            voluptate velit esse cillum dolore eu fugiat nulla pariatur.
            Excepteur sint occaecat cupidatat non proident, sunt in culpa qui
            officia deserunt mollit anim id est laborum. Lorem ipsum dolor sit
            amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt
            ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis
            nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
            consequat. Duis aute irure dolor in reprehenderit in voluptate velit
            esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
            cupidatat non proident, sunt in culpa qui officia deserunt mollit
            anim id est laborum.
          </p>
        </div>
        <aside className="border-l-1 border-slate-400 pl-10 ml-5 min-w-[350px]">
          <h2 className="text-xl text-slate-300 text-center">Comments</h2>
          <ul className="pt-5 flex flex-col gap-2 h-3/4 overflow-scroll">
            <Comment
              avatar="https://avatars.githubusercontent.com/u/73958393?v=4"
              author="ArthurMTS"
              text="Arioke adiouoke annie?"
            />
            <Comment
              avatar="https://avatars.githubusercontent.com/u/73958393?v=4"
              author="ArthurMTS"
              text="Arioke adiouoke annie?"
            />
            <Comment
              avatar="https://avatars.githubusercontent.com/u/73958393?v=4"
              author="ArthurMTS"
              text="Arioke adiouoke annie?"
            />
            <Comment
              avatar="https://avatars.githubusercontent.com/u/73958393?v=4"
              author="ArthurMTS"
              text="Arioke adiouoke annie?"
            />
            <Comment
              avatar="https://avatars.githubusercontent.com/u/73958393?v=4"
              author="ArthurMTS"
              text="Arioke adiouoke annie?"
            />
            <Comment
              avatar="https://avatars.githubusercontent.com/u/73958393?v=4"
              author="ArthurMTS"
              text="Arioke adiouoke annie?"
            />
            <Comment
              avatar="https://avatars.githubusercontent.com/u/73958393?v=4"
              author="ArthurMTS"
              text="Arioke adiouoke annie?"
            />
          </ul>
          <form className="absolute bottom-5 right-10 flex w-[310px] border border-slate-200 rounded">
            <input
              className="p-2 text-lg w-full bg-slate-100"
              type="text"
              placeholder="Type a comment..."
              required
            />
            <button
              type="submit"
              className="px-2 font-bold bg-indigo-500 text-slate-200 cursor-pointer hover:bg-indigo-700 rounded-r"
            >
              <img src={SendIcon} alt="Send Icon" />
            </button>
          </form>
        </aside>
        <p className="text-slate-400 absolute bottom-5">April 22, 2025</p>
        <button
          className="absolute top-3 right-3 cursor-pointer"
          onClick={onClosePost}
        >
          <img src={CloseIcon} width={30} alt="Close icon" />
        </button>
      </div>
    </section>
  );
}
