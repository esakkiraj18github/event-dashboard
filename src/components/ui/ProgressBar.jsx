import { getOccupancyStyles } from '../../utils/occupancy.js';

function ProgressBar({ percent, tier, showLabel = true, size = 'md' }) {
  const styles = getOccupancyStyles(tier);
  const heightClass = size === 'sm' ? 'h-2' : 'h-2.5';

  return (
    <div>
      {showLabel && (
        <div className="mb-1.5 flex items-center justify-between text-xs font-medium">
          <span className="text-slate-500 dark:text-slate-400">Occupancy</span>
          <span className={styles.text}>{percent}% filled</span>
        </div>
      )}
      <div
        className={`overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700 ${heightClass}`}
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${percent}% occupancy`}
      >
        <div
          className={`${heightClass} rounded-full transition-all duration-700 ease-out ${styles.bar}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

export default ProgressBar;
