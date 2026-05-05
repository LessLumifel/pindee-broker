export function FormError({ message }: { message?: unknown }) {
  if (!message) {
    return null;
  }

  return <p className="mt-2 text-sm text-danger">{String(message)}</p>;
}
