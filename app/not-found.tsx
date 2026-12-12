import type { Metadata } from 'next';
import Link from 'next/link';
import PageMessage from '@/components/PageMessage/PageMessage';

export const metadata: Metadata = {
  title: 'Page not found',
};

export default function NotFound() {
  return (
    <PageMessage
      title="Page not found"
      text="This page or car does not exist. Choose another car in our catalog."
    >
      <Link href="/catalog" className="button button-outline">
        View Catalog
      </Link>
    </PageMessage>
  );
}
