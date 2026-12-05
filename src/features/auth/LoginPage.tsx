import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"

import { Eyebrow, LiveDot } from "@/components/common"
import { TesseraMark } from "@/components/layout/TesseraMark"
import { ScreenPlaceholder } from "@/features/shared/ScreenPlaceholder"
import { Button } from "@/components/ui/button"

/** Sign in has no shell. Placeholder until screen 1 (Login.dc.html) is built. */
export default function LoginPage() {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <main className="flex flex-col px-6 py-8 md:px-14">
        <div className="flex items-center gap-2.5">
          <TesseraMark surface="theme" />
          <span className="text-base font-semibold tracking-[-0.02em]">Tessera</span>
        </div>
        <div className="mx-auto flex w-full max-w-[400px] flex-1 flex-col justify-center gap-6 py-10">
          <div>
            <Eyebrow>Finance operations</Eyebrow>
            <h1 className="mt-1.5">Sign in to Tessera</h1>
            <p className="mt-1 text-ink-2">Your agents have been busy. Here’s what they left for you.</p>
          </div>
          <ScreenPlaceholder reference="Login.dc.html" contents="Email, password, single sign-on and the Explore the demo panel." />
          <Button asChild className="self-start">
            <Link to="/">
              Open demo workspace
              <ArrowRight strokeWidth={1.9} />
            </Link>
          </Button>
        </div>
        <p className="flex items-center gap-2 text-[12.5px] text-ink-2">
          <LiveDot />
          All systems normal
        </p>
      </main>
      <aside aria-label="About Tessera" className="hidden flex-col justify-end bg-sidebar p-14 lg:flex">
        <p className="max-w-md text-[30px] leading-[38px] font-semibold tracking-[-0.02em] text-sidebar-strong">
          Every invoice, payment and receipt, handled piece by piece.
        </p>
      </aside>
    </div>
  )
}
