import { type ReactNode } from "react";

interface PageContainerProps {
  children: ReactNode;
  title?: string;
  action?: ReactNode;
}

export const PageContainer = ({
  children,
  title,
  action,
}: PageContainerProps) => {
  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto space-y-6">
      {(title || action) && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {title && (
            <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
          )}
          {action && <div>{action}</div>}
        </div>
      )}
      {children}
    </div>
  );
};
