"use client"

import { Button } from "@/components/components/button/(index)"
import { toast } from "@/components/components/toast/(index)"

export default function ToastDefault() {
  return (
    <>
      <Button
        variant="outline"
        onClick={() => toast("Event created", { description: "Friday, 6:00 PM" })}
      >
        Default
      </Button>
      <Button variant="outline" onClick={() => toast.success("Changes saved")}>
        Success
      </Button>
      <Button
        variant="outline"
        onClick={() => toast.error("Payment failed", { description: "Card was declined." })}
      >
        Error
      </Button>
      <Button variant="outline" onClick={() => toast.warning("Storage almost full")}>
        Warning
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast("Project archived", {
            action: { label: "Undo", onClick: () => toast.info("Project restored") },
          })
        }
      >
        With action
      </Button>
    </>
  )
}
