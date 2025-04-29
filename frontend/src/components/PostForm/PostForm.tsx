import { PopUpWrapper, Button } from "@/components";
import PlusIcon from "@/assets/plus.svg";

interface PostFormProps {
  open: boolean;
  setOpen: (value: boolean) => void;
}

export function PostForm({ open, setOpen }: PostFormProps) {
  const onCloseForm = () => {
    setOpen(false);
  };

  return (
    <PopUpWrapper
      className="flex-col items-center"
      open={open}
      closePopUp={onCloseForm}
    >
      <strong className="text-3xl text-slate-100 mb-5">Create New Post</strong>

      <form className="flex flex-col gap-3 w-[500px]">
        <input
          className="p-2 text-lg w-full bg-slate-100 rounded"
          type="text"
          placeholder="Title"
          required
        />
        <ul className="flex w-full overflow-scroll gap-2 py-3">
          <p className="text-slate-100 bg-indigo-500 px-1 rounded cursor-pointer hover:bg-red-500 hover:line-through">
            Java
          </p>
        </ul>
        <div className="flex gap-2">
          <input
            className="p-2 text-lg w-full bg-slate-100 rounded"
            type="text"
            placeholder="Tag"
          />
          <Button>
            <img src={PlusIcon} alt="Plus Icon" />
          </Button>
        </div>
        <textarea
          className="p-2 text-lg h-40 w-full bg-slate-100 rounded"
          placeholder="Body"
          required
        />
        <input
          className="p-2 text-lg w-full bg-slate-100 rounded"
          type="text"
          placeholder="Author"
          required
        />

        <Button type="submit">Submit</Button>
      </form>
    </PopUpWrapper>
  );
}
