"use client"

import { useState, useEffect } from "react"
import type { Meeting } from "@/types/meeting"

const API_BASE_URL = 'https://meeting-management-backend-vsz2.onrender.com/api'

export function useMeetings() {
  const [meetings, setMeetings] = useState<Meeting[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Load meetings from backend on mount
  useEffect(() => {
    fetchMeetings()
  }, [])

  // Fetch all meetings from backend
  const fetchMeetings = async () => {
    setIsLoading(true)
    setError(null)
    try {
      const response = await fetch(`${API_BASE_URL}/meetings`)
      if (!response.ok) throw new Error("Failed to fetch meetings")
      const data = await response.json()
      setMeetings(data)
    } catch (e) {
      console.error("Failed to fetch meetings:", e)
      setError("Failed to load meetings")
    } finally {
      setIsLoading(false)
    }
  }

  // Add a new meeting
  const addMeeting = async (newMeeting: Omit<Meeting, "id" | "actionItems" | "decisions">) => {
    setIsLoading(true)
    setError(null)
    try {
      const response = await fetch(`${API_BASE_URL}/meetings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...newMeeting,
          actionItems: [],
          decisions: [],
        }),
      })
      if (!response.ok) throw new Error("Failed to create meeting")
      const newMeetingData = await response.json()
      setMeetings((prev) => [newMeetingData, ...prev])
      return newMeetingData
    } catch (e) {
      console.error("Failed to add meeting:", e)
      setError("Failed to create meeting")
      throw e
    } finally {
      setIsLoading(false)
    }
  }

  // Update a meeting
  const updateMeeting = async (id: string, updates: Partial<Meeting>) => {
    setIsLoading(true)
    setError(null)
    try {
      const response = await fetch(`${API_BASE_URL}/meetings/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      })
      if (!response.ok) throw new Error("Failed to update meeting")
      const updatedMeeting = await response.json()
      setMeetings((prev) =>
        prev.map((m) => (m.id === id ? updatedMeeting : m))
      )
      return updatedMeeting
    } catch (e) {
      console.error("Failed to update meeting:", e)
      setError("Failed to update meeting")
      throw e
    } finally {
      setIsLoading(false)
    }
  }

  // Delete a meeting
  const deleteMeeting = async (id: string) => {
    setIsLoading(true)
    setError(null)
    try {
      const response = await fetch(`${API_BASE_URL}/meetings/${id}`, {
        method: "DELETE",
      })
      if (!response.ok) throw new Error("Failed to delete meeting")
      setMeetings((prev) => prev.filter((m) => m.id !== id))
    } catch (e) {
      console.error("Failed to delete meeting:", e)
      setError("Failed to delete meeting")
      throw e
    } finally {
      setIsLoading(false)
    }
  }

  // Generate report (stays local, no API needed)
  const generateReport = (meeting: Meeting) => {
    const report = `
MEETING MINUTES REPORT
=====================

Title: ${meeting.title}
Date: ${new Date(meeting.date).toLocaleDateString()}
Attendees: ${meeting.attendees.join(", ") || "None"}

MINUTES
-------
${meeting.minutes || "No minutes recorded."}

DECISIONS MADE
--------------
${meeting.decisions.length > 0 ? meeting.decisions.map((d, i) => `${i + 1}. ${d.description}`).join("\n") : "No decisions recorded."}

ACTION ITEMS
------------
${
  meeting.actionItems.length > 0
    ? meeting.actionItems
        .map(
          (item, i) =>
            `${i + 1}. [${item.status === "completed" ? "X" : " "}] ${item.description}
   Owner: ${item.owner || "Unassigned"}
   Due: ${item.dueDate ? new Date(item.dueDate).toLocaleDateString() : "No due date"}`,
        )
        .join("\n\n")
    : "No action items."
}

---
Report generated on ${new Date().toLocaleString()}
    `.trim()

    const blob = new Blob([report], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${meeting.title.replace(/\s+/g, "_")}_${meeting.date}_report.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return {
    meetings,
    isLoading,
    error,
    addMeeting,
    updateMeeting,
    deleteMeeting,
    generateReport,
    fetchMeetings,
  }
}