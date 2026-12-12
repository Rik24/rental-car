import css from './LoadMoreButton.module.css';

interface LoadMoreButtonProps {
  onClick: () => void;
  disabled: boolean;
}

export default function LoadMoreButton({
  onClick,
  disabled,
}: LoadMoreButtonProps) {
  return (
    <button
      type="button"
      className={`button button-outline ${css.button}`}
      onClick={onClick}
      disabled={disabled}
    >
      Load more
    </button>
  );
}
