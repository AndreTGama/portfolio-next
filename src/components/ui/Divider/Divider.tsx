import { ReactProps } from "@/types/ReactProps";

export default function Divider({ children }: ReactProps) {
  return (
    <div>
      <hr/>
      <h2 className="px-10 py-4 text-center md:text-left text-2xl font-bold uppercase tracking-[0.2em]">
        {children}
      </h2>
      <hr/>
    </div>
  );
}