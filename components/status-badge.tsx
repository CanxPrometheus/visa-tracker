import { VisaStatus } from '@/lib/types';
import { Badge } from '@/components/ui/badge';

interface StatusBadgeProps {
  status: VisaStatus;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const getVariant = () => {
    switch (status) {
      case 'Available':
        return 'default';
      case 'Recently Opened':
        return 'default';
      case 'Limited':
        return 'secondary';
      case 'Closed':
        return 'destructive';
      case 'Unknown':
        return 'outline';
      default:
        return 'outline';
    }
  };

  const getStyles = () => {
    switch (status) {
      case 'Available':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 border-green-300 dark:border-green-800';
      case 'Recently Opened':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 border-blue-300 dark:border-blue-800';
      case 'Limited':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 border-yellow-300 dark:border-yellow-800';
      case 'Closed':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 border-red-300 dark:border-red-800';
      case 'Unknown':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400 border-gray-300 dark:border-gray-800';
      default:
        return '';
    }
  };

  return (
    <Badge variant={getVariant()} className={`${getStyles()} font-medium ${className}`}>
      {status}
    </Badge>
  );
}
