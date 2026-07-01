import { CheckCircle2, XCircle } from "lucide-react";

export default function Alert({
  type,
  message,
}: {
  type: "success" | "error";
  message: string;
}) {
  const isSuccess = type === "success";
  return (
    <div
      role="alert"
      className={`flex items-start gap-3 border-3 border-ink dark:border-white rounded-brut px-4 py-3 shadow-brut-sm ${
        isSuccess ? "bg-lime" : "bg-coral"
      } text-ink`}
    >
      {isSuccess ? (
        <CheckCircle2 className="shrink-0 mt-0.5" size={20} aria-hidden="true" />
      ) : (
        <XCircle className="shrink-0 mt-0.5" size={20} aria-hidden="true" />
      )}
      <p className="font-semibold text-sm">{message}</p>
    </div>
  );
}
