'use client';

import PageMessage from '@/components/PageMessage/PageMessage';

interface ErrorPageProps {
  retry: () => void;
}

export default function ErrorPage({ retry }: ErrorPageProps) {
  return (
    <>
      <title>Something went wrong | RentalCar</title>
      <PageMessage
        title="Something went wrong"
        text="We could not load this page. Please try again."
      >
        <button type="button" className="button button-outline" onClick={retry}>
          Try again
        </button>
      </PageMessage>
    </>
  );
}
