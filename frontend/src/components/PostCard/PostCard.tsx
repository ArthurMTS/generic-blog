import CommentIcon from "@/assets/comment-text-outline.svg";

export function PostCard() {
  return (
    <li className="w-80 border bg-slate-900 cursor-pointer rounded-lg p-5 border-slate-500 hover:border-slate-400">
      <strong className="text-white text-xl">Why use java for backend</strong>
      <ul className="flex flex-wrap items-center gap-1 mt-2">
        <li className="text-slate-100 bg-indigo-500 px-1 rounded">Java</li>
        <li className="text-slate-100 bg-indigo-500 px-1 rounded">Backend</li>
        <li className="text-slate-100 bg-indigo-500 px-1 rounded">Advice</li>
      </ul>
      <p className="text-slate-300 text-justify my-4">
        Java is a very versatile programming language that works for multiple...
      </p>
      <div className="flex items-center gap-2">
        <p className="text-slate-400">Apr 11</p>
        <p className="flex bg-indigo-500 rounded-full px-2 items-center text-slate-100 gap-2">
          <img src={CommentIcon} alt="comments icon" width={22} />{" "}
          <span className="mb-1">31</span>
        </p>
      </div>
    </li>
  );
}
