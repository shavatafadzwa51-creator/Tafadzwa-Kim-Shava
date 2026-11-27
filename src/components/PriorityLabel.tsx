import type {TaskPriority} from '../types/lifeos';

interface PriorityLabelProps {
  priority: TaskPriority;
}

export function PriorityLabel({priority}: PriorityLabelProps) {
  const styles: Record<TaskPriority, string> = {
    Normal: 'text-[#8dbce0] bg-[#162d47] border-[#24466b]',
    Important: 'text-[#ffd166] bg-[#332914] border-[#59471f]',
    Urgent: 'text-[#ff7185] bg-[#381926] border-[#662c43]',
  };

  return (
    <span
      className={`inline-block mt-1 px-2 py-0.5 text-[11px] font-medium rounded-md border whitespace-nowrap ${styles[priority]}`}
    >
      {priority}
    </span>
  );
}
