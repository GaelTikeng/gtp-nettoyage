export default function Template({ children }: { children: React.ReactNode }) {
  /* Re-mounted on every navigation → CSS entrance animation per page */
  return <div className="page-enter">{children}</div>;
}
