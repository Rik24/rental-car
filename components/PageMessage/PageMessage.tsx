import css from './PageMessage.module.css';

interface PageMessageProps {
  title: string;
  text: string;
  children: React.ReactNode;
}

export default function PageMessage({
  title,
  text,
  children,
}: PageMessageProps) {
  return (
    <main className={css.main}>
      <h1 className={css.title}>{title}</h1>
      <p className={css.text}>{text}</p>
      {children}
    </main>
  );
}
