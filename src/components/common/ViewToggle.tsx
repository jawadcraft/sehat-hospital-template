import { LayoutGrid, Rows3 } from 'lucide-react';

export type ViewMode = 'grid' | 'list';

export function ViewToggle({
  value,
  onChange,
  label = 'Change layout',
}: {
  value: ViewMode;
  onChange: (value: ViewMode) => void;
  label?: string;
}) {
  return (
    <div className="view-toggle" role="group" aria-label={label}>
      <button
        type="button"
        className={value === 'grid' ? 'is-active' : undefined}
        aria-pressed={value === 'grid'}
        onClick={() => onChange('grid')}
        title="Grid view"
      >
        <LayoutGrid size={15} aria-hidden="true" />
        <span>Grid</span>
      </button>
      <button
        type="button"
        className={value === 'list' ? 'is-active' : undefined}
        aria-pressed={value === 'list'}
        onClick={() => onChange('list')}
        title="List view"
      >
        <Rows3 size={15} aria-hidden="true" />
        <span>List</span>
      </button>
    </div>
  );
}
