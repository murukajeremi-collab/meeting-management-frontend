"use client"

import { useState } from "react"
import type { Meeting, ActionItem, Decision } from "@/types/meeting"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Calendar, Users, Trash2, Plus, Download, CheckCircle2, Circle, Edit2, Save } from "lucide-react"

interface MeetingDetailProps {
  meeting: Meeting
  onUpdate: (id: string, updates: Partial<Meeting>) => void
  onDelete: () => void
  onGenerateReport: (meeting: Meeting) => void
}

export function MeetingDetail({ meeting, onUpdate, onDelete, onGenerateReport }: MeetingDetailProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editedMinutes, setEditedMinutes] = useState(meeting.minutes)

  const handleAddActionItem = () => {
    const newAction: ActionItem = {
      id: Date.now().toString(),
      description: "",
      owner: "",
      dueDate: new Date().toISOString().split("T")[0],
      status: "pending",
    }
    onUpdate(meeting.id, {
      actionItems: [...meeting.actionItems, newAction],
    })
  }

  const handleUpdateActionItem = (actionId: string, updates: Partial<ActionItem>) => {
    onUpdate(meeting.id, {
      actionItems: meeting.actionItems.map((item) => (item.id === actionId ? { ...item, ...updates } : item)),
    })
  }

  const handleDeleteActionItem = (actionId: string) => {
    onUpdate(meeting.id, {
      actionItems: meeting.actionItems.filter((item) => item.id !== actionId),
    })
  }

  const handleAddDecision = () => {
    const newDecision: Decision = {
      id: Date.now().toString(),
      description: "",
    }
    onUpdate(meeting.id, {
      decisions: [...meeting.decisions, newDecision],
    })
  }

  const handleUpdateDecision = (decisionId: string, description: string) => {
    onUpdate(meeting.id, {
      decisions: meeting.decisions.map((decision) =>
        decision.id === decisionId ? { ...decision, description } : decision,
      ),
    })
  }

  const handleDeleteDecision = (decisionId: string) => {
    onUpdate(meeting.id, {
      decisions: meeting.decisions.filter((decision) => decision.id !== decisionId),
    })
  }

  const handleSaveMinutes = () => {
    onUpdate(meeting.id, { minutes: editedMinutes })
    setIsEditing(false)
  }

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <Card className="p-6 border-border shadow-md bg-linear-to-br from-card to-muted/10">
        <div className="flex items-start justify-between mb-4">
          <div className="space-y-1">
            <h2 className="text-2xl font-semibold text-card-foreground text-balance">{meeting.title}</h2>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{new Date(meeting.date).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                <span>{meeting.attendees.length} attendees</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => onGenerateReport(meeting)}>
              <Download className="mr-2 h-4 w-4" />
              Export Report
            </Button>
            <Button variant="destructive" size="sm" onClick={onDelete}>
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {meeting.attendees.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {meeting.attendees.map((attendee, index) => (
              <Badge key={index} variant="secondary">
                {attendee}
              </Badge>
            ))}
          </div>
        )}
      </Card>

      {/* Minutes Card */}
      <Card className="p-6 border-border shadow-md bg-card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-card-foreground">Meeting Minutes</h3>
          <Button variant="ghost" size="sm" onClick={isEditing ? handleSaveMinutes : () => setIsEditing(true)}>
            {isEditing ? (
              <>
                <Save className="mr-2 h-4 w-4" />
                Save
              </>
            ) : (
              <>
                <Edit2 className="mr-2 h-4 w-4" />
                Edit
              </>
            )}
          </Button>
        </div>
        {isEditing ? (
          <Textarea
            value={editedMinutes}
            onChange={(e) => setEditedMinutes(e.target.value)}
            className="min-h-50"
            placeholder="Enter meeting minutes..."
          />
        ) : (
          <p className="text-sm text-muted-foreground whitespace-pre-wrap leading-relaxed">
            {meeting.minutes || "No minutes recorded yet."}
          </p>
        )}
      </Card>

      {/* Decisions Card */}
      <Card className="p-6 border-border shadow-md bg-linear-to-br from-card to-accent/5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-card-foreground">Decisions</h3>
          <Button variant="outline" size="sm" onClick={handleAddDecision} className="shadow-sm bg-transparent">
            <Plus className="mr-2 h-4 w-4" />
            Add Decision
          </Button>
        </div>
        <div className="space-y-3">
          {meeting.decisions.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">No decisions recorded</p>
          ) : (
            meeting.decisions.map((decision) => (
              <div
                key={decision.id}
                className="flex items-start gap-3 p-3 rounded-lg bg-linear-to-r from-accent/5 to-transparent border border-accent/20"
              >
                <Input
                  value={decision.description}
                  onChange={(e) => handleUpdateDecision(decision.id, e.target.value)}
                  placeholder="Decision description..."
                  className="flex-1"
                />
                <Button variant="ghost" size="sm" onClick={() => handleDeleteDecision(decision.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))
          )}
        </div>
      </Card>

      {/* Action Items Card */}
      <Card className="p-6 border-border shadow-md bg-linear-to-br from-card to-primary/5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-card-foreground">Action Items</h3>
          <Button variant="outline" size="sm" onClick={handleAddActionItem} className="shadow-sm bg-transparent">
            <Plus className="mr-2 h-4 w-4" />
            Add Action
          </Button>
        </div>
        <div className="space-y-3">
          {meeting.actionItems.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">No action items yet</p>
          ) : (
            meeting.actionItems.map((action) => (
              <div
                key={action.id}
                className="p-4 rounded-lg border-2 border-border bg-linear-to-r from-card to-muted/20 space-y-3 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-3">
                  <button
                    onClick={() =>
                      handleUpdateActionItem(action.id, {
                        status: action.status === "completed" ? "pending" : "completed",
                      })
                    }
                    className="mt-1 hover:scale-110 transition-transform"
                  >
                    {action.status === "completed" ? (
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                    ) : (
                      <Circle className="h-5 w-5 text-muted-foreground hover:text-primary/50" />
                    )}
                  </button>
                  <div className="flex-1 space-y-2">
                    <Input
                      value={action.description}
                      onChange={(e) => handleUpdateActionItem(action.id, { description: e.target.value })}
                      placeholder="Action description..."
                      className={action.status === "completed" ? "line-through" : ""}
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <Label className="text-xs text-muted-foreground">Owner</Label>
                        <Input
                          value={action.owner}
                          onChange={(e) => handleUpdateActionItem(action.id, { owner: e.target.value })}
                          placeholder="Assign to..."
                          size={1}
                        />
                      </div>
                      <div>
                        <Label className="text-xs text-muted-foreground">Due Date</Label>
                        <Input
                          type="date"
                          value={action.dueDate}
                          onChange={(e) => handleUpdateActionItem(action.id, { dueDate: e.target.value })}
                        />
                      </div>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => handleDeleteActionItem(action.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  )
}
