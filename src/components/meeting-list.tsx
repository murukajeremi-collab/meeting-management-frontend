"use client"

import type { Meeting } from "@/types/meeting"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Calendar, Users } from "lucide-react"
import { cn } from "@/lib/utils"

interface MeetingListProps {
  meetings: Meeting[]
  selectedId: string | null
  onSelect: (id: string) => void
}

export function MeetingList({ meetings, selectedId, onSelect }: MeetingListProps) {
  if (meetings.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <p className="text-sm text-muted-foreground">No meetings yet</p>
      </div>
    )
  }

  return (
    <ScrollArea className="h-150">
      <div className="space-y-2">
        {meetings.map((meeting) => (
          <button
            key={meeting.id}
            onClick={() => onSelect(meeting.id)}
            className={cn(
              "w-full text-left p-3 rounded-lg border transition-all duration-200",
              selectedId === meeting.id
                ? "bg-linear-to-r from-primary/10 to-accent/10 border-primary shadow-md"
                : "bg-card hover:bg-linear-to-r hover:from-muted hover:to-muted/50 border-border hover:border-primary/30",
            )}
          >
            <h3 className="font-medium text-sm text-card-foreground mb-2 line-clamp-1">{meeting.title}</h3>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                <span>{new Date(meeting.date).toLocaleDateString()}</span>
              </div>
              {meeting.attendees.length > 0 && (
                <div className="flex items-center gap-1">
                  <Users className="h-3 w-3" />
                  <span>{meeting.attendees.length}</span>
                </div>
              )}
            </div>
          </button>
        ))}
      </div>
    </ScrollArea>
  )
}
