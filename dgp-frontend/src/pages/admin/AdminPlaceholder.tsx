import { Construction } from "lucide-react";

export default function AdminPlaceholder({ title }: { title: string }) {
  return (
    <div>
      <h2 className="section-title mb-6">{title}</h2>
      <div className="card flex flex-col items-center py-16 text-center">
        <Construction className="mb-3 text-gray-300 dark:text-gray-600" size={48} />
        <p className="text-gray-500 dark:text-gray-400">
          {title} management UI — connect to your backend routes when ready.
        </p>
      </div>
    </div>
  );
}
