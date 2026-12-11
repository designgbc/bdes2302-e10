import { Card } from "@/components/ui/card"
import { Kbd, KbdGroup } from "@/components/ui/kbd"

export function MyComponent () {
  return (
    <Card className="flex flex-col text-center">
        <p>Use{" "}
        <KbdGroup>
          <Kbd>Ctrl + B</Kbd>
          <Kbd>Ctrl + K</Kbd>
        </KbdGroup>{" "}
        to do... something?</p>
    </Card>
  )
}
