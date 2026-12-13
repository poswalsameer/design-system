import { Avatar, AvatarFallback, AvatarImage } from "@/components/components/avatar/(index)"

export default function AvatarDefault() {
  return (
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
  )
}
