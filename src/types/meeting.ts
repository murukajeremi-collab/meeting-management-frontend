export interface ActionItem {
  id: string
  description: string
  owner: string
  dueDate: string
  status: "pending" | "completed"
}

export interface Decision {
  id: string
  description: string
}

export interface Meeting {
  id: string
  title: string
  date: string
  attendees: string[]
  minutes: string
  actionItems: ActionItem[]
  decisions: Decision[]
}
