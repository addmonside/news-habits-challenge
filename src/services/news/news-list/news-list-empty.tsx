import { Newspaper } from "lucide-react";
import { Empty } from "@/shared/ui/kit";
import { useMemo, type ReactNode } from "react";

type Variant = "empty" | "error";

export function NewsListEmpty({
  variant = "empty",
  action,
}: {
  variant?: Variant;
  action?: ReactNode;
}) {
  const { title, description } = useMemo(
    () =>
      variant === "empty"
        ? {
            title: "Пока пусто",
            description: "Новостей пока нет — загляните позже.",
          }
        : {
            title: "Источник новостей недоступен",
            description: "Не удалось загрузить новости. Проверьте соединение и попробуйте снова.",
          },
    [variant],
  );
  return (
    <Empty
      icon={<Newspaper className="h-6 w-6" />}
      title={title}
      description={description}
      action={action}
    />
  );
}
