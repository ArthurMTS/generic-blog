interface CommentProps {
  avatar: string;
  author: string;
  text: string;
}

export function Comment({ avatar, author, text }: CommentProps) {
  return (
    <li className="bg-slate-950 w-full p-4 flex gap-2 items-centera rounded-lg border border-slate-950 hover:border-slate-400">
      <img
        src={avatar}
        alt="User avatar"
        className="rounded-full w-[40px] h-[40px] cursor-pointer"
      />
      <div>
        <p className="font-bold text-slate-300 cursor-pointer">@{author}</p>
        <p className="text-slate-200">{text}</p>
      </div>
    </li>
  );
}
