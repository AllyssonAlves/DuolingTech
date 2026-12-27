import { requireStudent } from "@/lib/auth";

const layout = async ({ children }: { children: React.ReactNode }) => {
  await requireStudent();

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-full w-full flex-col">{children}</div>
    </div>
  );
};

export default layout;
