"use client"

import styles from "./theme.module.css"
import { buttonVariants } from "@/components/ui/button"
import { MyChart } from "./chart"
import { MyComponent } from "./component"

export default function Page() {
  return (
    <main className={`${styles.theme} flex min-h-screen items-center justify-center bg-background p-6 text-foreground`}>
      <div className="w-full max-w-md space-y-6">
        <div className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Webdev Enthusiast</p>
          <h1 className="text-4xl font-semibold tracking-tight text-primary">Chris Kim</h1>
          <p>Chris Kim is a Toronto-based design-developer hybrid.</p>
        </div>

        <a className={buttonVariants({ variant: "secondary" })} target="_blank" href="https://goodcodeclub.com" type="button">
          Visit Website
        </a>

        <MyChart />
        <MyComponent />

      </div>
    </main>
  )
}
