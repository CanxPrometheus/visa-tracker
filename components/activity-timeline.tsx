import { StatusHistory } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { StatusBadge } from './status-badge';
import { formatTimeAgo } from '@/lib/data-helpers';
import { ArrowRight, Clock } from 'lucide-react';

interface ActivityTimelineProps {
  activities: StatusHistory[];
  limit?: number;
}

export function ActivityTimeline({ activities, limit = 10 }: ActivityTimelineProps) {
  const displayActivities = activities.slice(0, limit);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {displayActivities.map((activity, index) => (
            <div
              key={activity.id}
              className={`flex gap-4 ${
                index !== displayActivities.length - 1 ? 'pb-4 border-b' : ''
              }`}
            >
              <div className="flex flex-col items-center">
                <div className="h-2 w-2 rounded-full bg-blue-600 dark:bg-blue-400 mt-2" />
                {index !== displayActivities.length - 1 && (
                  <div className="w-px h-full bg-border mt-1" />
                )}
              </div>

              <div className="flex-1 space-y-1 pb-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <p className="text-sm font-medium">
                      {activity.office} - {activity.category}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {activity.city}, {activity.country}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    {formatTimeAgo(activity.timestamp)}
                  </span>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <StatusBadge status={activity.oldStatus} />
                  <ArrowRight className="h-3 w-3 text-muted-foreground" />
                  <StatusBadge status={activity.newStatus} />
                </div>

                <p className="text-xs text-muted-foreground">
                  Source: {activity.source}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
