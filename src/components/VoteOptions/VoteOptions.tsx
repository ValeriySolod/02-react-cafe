import css from './VoteOptions.module.css';
import type { Votes } from '../../types/votes';

interface VoteOptionsProps {
  onVote: (voteType: keyof Votes) => void;
  onReset: () => void;
  totalVotes: number;
}

export default function VoteOptions({
  onVote,
  onReset,
  totalVotes,
}: VoteOptionsProps) {
  return (
    <div className={css.container}>
      <button className={css.button} onClick={() => onVote('good')}>
        Good
      </button>

      <button className={css.button} onClick={() => onVote('neutral')}>
        Neutral
      </button>

      <button className={css.button} onClick={() => onVote('bad')}>
        Bad
      </button>

      {totalVotes > 0 && (
        <button className={css.button} onClick={onReset}>
          Reset
        </button>
      )}
    </div>
  );
}