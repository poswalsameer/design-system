import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/components/tabs/(index)"

export default function TabsSegmented() {
  return (
    <Tabs defaultValue="week" className="w-full max-w-sm">
      <TabsList variant="segmented">
        <TabsTrigger value="day">Day</TabsTrigger>
        <TabsTrigger value="week">Week</TabsTrigger>
        <TabsTrigger value="month">Month</TabsTrigger>
      </TabsList>
      <TabsContent value="day" className="text-sm text-foreground-secondary">
        12,408 requests today.
      </TabsContent>
      <TabsContent value="week" className="text-sm text-foreground-secondary">
        2.1M requests this week.
      </TabsContent>
      <TabsContent value="month" className="text-sm text-foreground-secondary">
        9.4M requests this month.
      </TabsContent>
    </Tabs>
  )
}
