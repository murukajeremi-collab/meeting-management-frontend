"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, FileText, CheckSquare } from "lucide-react"
import { MeetingList } from "@/components/meeting-list"
import { MeetingDetail } from "@/components/meeting-detail"
import { NewMeetingDialog } from "@/components/new-meeting-dialog"
import { ActionItemsList } from "@/components/action-items-list"
import { ThemeToggle } from "@/components/theme-toggle"
import { useMeetings } from "@/hooks/use-meetings"

export  function MeetingTracker() {
  const [selectedMeetingId, setSelectedMeetingId] = useState<string | null>(null)
  const [isNewMeetingOpen, setIsNewMeetingOpen] = useState(false)
  const { meetings, addMeeting, updateMeeting, deleteMeeting, generateReport } = useMeetings()

  const selectedMeeting = meetings.find((m) => m.id === selectedMeetingId)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-gradient-to-r from-card via-card to-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-lg">
                <FileText className="h-5 w-5 text-primary-foreground" />
              </div>
              <h1 className="text-xl font-semibold text-foreground">Meeting Minutes Tracker</h1>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Button onClick={() => setIsNewMeetingOpen(true)} className="shadow-md">
                <Plus className="mr-2 h-4 w-4" />
                New Meeting
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="meetings" className="space-y-6">
          <TabsList className="bg-card border border-border shadow-sm">
            <TabsTrigger value="meetings" className="gap-2">
              <FileText className="h-4 w-4" />
              Meetings
            </TabsTrigger>
            <TabsTrigger value="actions" className="gap-2">
              <CheckSquare className="h-4 w-4" />
              Action Items
            </TabsTrigger>
          </TabsList>

          <TabsContent value="meetings" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Meeting List */}
              <div className="lg:col-span-1">
                <Card className="p-4 border-border shadow-md bg-card">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold text-card-foreground">Recent Meetings</h2>
                    <span className="text-sm px-2 py-1 rounded-md bg-accent/10 text-accent font-medium">
                      {meetings.length} total
                    </span>
                  </div>
                  <MeetingList meetings={meetings} selectedId={selectedMeetingId} onSelect={setSelectedMeetingId} />
                </Card>
              </div>

              {/* Meeting Detail */}
              <div className="lg:col-span-2">
                {selectedMeeting ? (
                  <MeetingDetail
                    meeting={selectedMeeting}
                    onUpdate={updateMeeting}
                    onDelete={() => {
                      deleteMeeting(selectedMeetingId!)
                      setSelectedMeetingId(null)
                    }}
                    onGenerateReport={generateReport}
                  />
                ) : (
                  <Card className="p-12 border-border shadow-md bg-gradient-to-br from-card to-muted/20">
                    <div className="flex flex-col items-center justify-center text-center space-y-4">
                      <div className="rounded-full bg-gradient-to-br from-primary/10 to-accent/10 p-8 border-2 border-primary/20">
                        <FileText className="h-12 w-12 text-primary" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-lg font-medium text-card-foreground">No meeting selected</h3>
                        <p className="text-sm text-muted-foreground max-w-sm">
                          Select a meeting from the list or create a new one to get started
                        </p>
                      </div>
                      <Button onClick={() => setIsNewMeetingOpen(true)} className="shadow-md">
                        <Plus className="mr-2 h-4 w-4" />
                        Create New Meeting
                      </Button>
                    </div>
                  </Card>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="actions">
            <ActionItemsList meetings={meetings} onUpdateMeeting={updateMeeting} />
          </TabsContent>
        </Tabs>
      </div>

      <NewMeetingDialog
        open={isNewMeetingOpen}
        onOpenChange={setIsNewMeetingOpen}
        onSubmit={(meeting) => {
          const newMeeting = addMeeting(meeting)
          setSelectedMeetingId(newMeeting.id)
          setIsNewMeetingOpen(false)
        }}
      />
    </div>
  )
}
