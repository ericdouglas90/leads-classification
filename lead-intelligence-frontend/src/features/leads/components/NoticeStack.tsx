interface NoticeStackProps {
  notice: string;
  errorState: string;
}

export function NoticeStack({ notice, errorState }: NoticeStackProps) {
  if (!notice && !errorState) {
    return null;
  }

  return (
    <>
      {notice ? <section className="glass-card border-teal-400/30 bg-teal-500/10 p-3 text-sm text-teal-100">{notice}</section> : null}
      {errorState ? <section className="glass-card border-rose-400/30 bg-rose-500/10 p-3 text-sm text-rose-100">{errorState}</section> : null}
    </>
  );
}