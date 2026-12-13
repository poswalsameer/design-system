import { BriefcaseIcon, GitPullRequestIcon, ImageIcon, LaptopIcon } from "lucide-react"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/components/tabs/(index)"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/components/tooltip/(index)"

const tabs = [
  { id: "experience", label: "Work experience", Icon: BriefcaseIcon },
  { id: "projects", label: "Projects", Icon: LaptopIcon },
  { id: "oss", label: "Open source", Icon: GitPullRequestIcon },
  { id: "gallery", label: "Gallery", Icon: ImageIcon },
]

export default function TabsUnderline() {
  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="text-sm text-foreground-secondary">
          Content blurs in when the tab changes.
        </TabsContent>
        <TabsContent value="activity" className="text-sm text-foreground-secondary">
          No recent activity.
        </TabsContent>
        <TabsContent value="settings" className="text-sm text-foreground-secondary">
          Settings live here.
        </TabsContent>
      </Tabs>

      <Tabs defaultValue="experience">
        <TabsList>
          {tabs.map(({ id, label, Icon }) => (
            <Tooltip key={id}>
              <TooltipTrigger asChild>
                <TabsTrigger value={id} aria-label={label}>
                  <Icon />
                </TabsTrigger>
              </TooltipTrigger>
              <TooltipContent side="top">{label}</TooltipContent>
            </Tooltip>
          ))}
        </TabsList>
      </Tabs>
    </div>
  )
}
