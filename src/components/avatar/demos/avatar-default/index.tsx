import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "@/components/avatar/(index)"

export default function AvatarDefault() {
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex items-end gap-4">
        <Avatar size="sm">
          <AvatarImage src="https://github.com/poswalsameer.png" alt="Sameer Poswal" />
          <AvatarFallback>SP</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarImage src="https://github.com/poswalsameer.png" alt="Sameer Poswal" />
          <AvatarFallback>SP</AvatarFallback>
        </Avatar>
        <Avatar size="lg">
          <AvatarFallback>SP</AvatarFallback>
        </Avatar>
      </div>
      <AvatarGroup>
        {["AK", "RS", "MP", "+4"].map((initials) => (
          <Avatar key={initials} size="sm">
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
        ))}
      </AvatarGroup>
    </div>
  )
}
