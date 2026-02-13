"use client"

import type { Meeting } from "@/types/meeting"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Circle, Calendar, User } from "lucide-react"
import { cn } from "@/lib/utils"

interface ActionItemsListProps {
  meetings: Meeting[]
  onUpdateMeeting: (id: string, updates: Partial<Meeting>) => void
}

export function ActionItemsList({ meetings, onUpdateMeeting }: ActionItemsListProps) {
  const allActionItems = meetings.flatMap((meeting) =>
    meeting.actionItems.map((item) => ({
      ...item,
      meetingId: meeting.id,
      meetingTitle: meeting.title,
    })),
  )

  const pendingItems = allActionItems.filter((item) => item.status === "pending")
  const completedItems = allActionItems.filter((item) => item.status === "completed")

  const toggleActionStatus = (meetingId: string, actionId: string, currentStatus: string) => {
    const meeting = meetings.find((m) => m.id === meetingId)
    if (!meeting) return

    onUpdateMeeting(meetingId, {
      actionItems: meeting.actionItems.map((item) =>
        item.id === actionId ? { ...item, status: currentStatus === "completed" ? "pending" : "completed" } : item,
      ),
    })
  }

  const isOverdue = (dueDate: string) => {
    return new Date(dueDate) < new Date() && dueDate !== ""
  }

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 border-border shadow-md bg-linear-to-br from-card to-muted/20">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Total Actions</p>
            <p className="text-3xl font-semibold text-card-foreground">{allActionItems.length}</p>
          </div>
        </Card>
        <Card className="p-6 border-border shadow-md bg-linear-to-br from-card to-accent/10">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Pending</p>
            <p className="text-3xl font-semibold text-accent">{pendingItems.length}</p>
          </div>
        </Card>
        <Card className="p-6 border-border shadow-md bg-linear-to-br from-card to-primary/10">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Completed</p>
            <p className="text-3xl font-semibold text-primary">{completedItems.length}</p>
          </div>
        </Card>
      </div>

      {/* Pending Actions */}
      <Card className="p-6 border-border shadow-md bg-card">
        <h3 className="text-lg font-semibold text-card-foreground mb-4">Pending Actions ({pendingItems.length})</h3>
        <div className="space-y-3">
          {pendingItems.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">No pending actions. Great work!</p>
          ) : (
            pendingItems.map((item) => (
              <div
                key={`${item.meetingId}-${item.id}`}
                className="flex items-start gap-4 p-4 rounded-lg border border-border bg-linear-to-r from-card to-muted/10 hover:from-accent/5 hover:to-accent/10 hover:border-accent/30 transition-all duration-200 shadow-sm"
              >
                <button
                  onClick={() => toggleActionStatus(item.meetingId, item.id, item.status)}
                  className="mt-1 hover:scale-110 transition-transform"
                >
                  <Circle className="h-5 w-5 text-muted-foreground hover:text-accent" />
                </button>
                <div className="flex-1 space-y-2">
                  <p className="text-sm font-medium text-card-foreground leading-relaxed">
                    {item.description || "No description"}
                  </p>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <Badge variant="outline" className="text-xs">
                      {item.meetingTitle}
                    </Badge>
                    {item.owner && (
                      <div className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        <span>{item.owner}</span>
                      </div>
                    )}
                    {item.dueDate && (
                      <div
                        className={cn(
                          "flex items-center gap-1",
                          isOverdue(item.dueDate) && "text-destructive font-medium",
                        )}
                      >
                        <Calendar className="h-3 w-3" />
                        <span>
                          {new Date(item.dueDate).toLocaleDateString()}
                          {isOverdue(item.dueDate) && " (Overdue)"}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </Card>

      {/* Completed Actions */}
      <Card className="p-6 border-border shadow-md bg-card">
        <h3 className="text-lg font-semibold text-card-foreground mb-4">Completed Actions ({completedItems.length})</h3>
        <div className="space-y-3">
          {completedItems.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">No completed actions yet</p>
          ) : (
            completedItems.map((item) => (
              <div
                key={`${item.meetingId}-${item.id}`}
                className="flex items-start gap-4 p-4 rounded-lg border border-border bg-linear-to-r from-card to-primary/5 opacity-75 hover:opacity-100 transition-opacity"
              >
                <button onClick={() => toggleActionStatus(item.meetingId, item.id, item.status)} className="mt-1">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                </button>
                <div className="flex-1 space-y-2">
                  <p className="text-sm font-medium text-card-foreground line-through leading-relaxed">
                    {item.description || "No description"}
                  </p>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <Badge variant="outline" className="text-xs">
                      {item.meetingTitle}
                    </Badge>
                    {item.owner && (
                      <div className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        <span>{item.owner}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  )
}
