interface ErrorMessageProps {
  message: string;
}

export default function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <div className="bg-red-50 text-red-600 p-4 rounded-lg flex items-center gap-3 w-full my-4">
      <span className="text-xl">⚠</span>
      <p className="font-medium">{message}</p>
    </div>
  );
}
