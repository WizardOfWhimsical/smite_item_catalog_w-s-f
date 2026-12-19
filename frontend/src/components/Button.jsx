export default function Button({ children, ...props }) {
  return (
    <button
      className="bg-green-600 hover:bg-green-500 transition-colors rounded px-2 py-1 disabled:opacity-30 disabled:cursor-not-allowed text-violet-950 self-center"
      {...props}
    >
      {children}
    </button>
  );
}
