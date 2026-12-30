import type { DashboardSummary } from '../../shared/types/content'

export async function loadDashboard(): Promise<DashboardSummary> {
  const response = await fetch('/generated/dashboard.json')
  if (!response.ok) {
    throw new Error(`Failed to load dashboard artifact: ${response.status}`)
  }

  const payload: unknown = await response.json()
  if (
    typeof payload !== 'object' ||
    payload === null ||
    typeof (payload as DashboardSummary).publishedUpdates !== 'number' ||
    typeof (payload as DashboardSummary).activeTopics !== 'number' ||
    typeof (payload as DashboardSummary).explanation !== 'string'
  ) {
    throw new Error('Invalid dashboard artifact.')
  }

  return payload as DashboardSummary
}
