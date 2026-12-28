export function ErrorState({ title, text }: { title: string; text: string }) {
  return (
    <div className="error-state" role="alert">
      <strong>{title}</strong>
      <span>{text}</span>
    </div>
  );
}
