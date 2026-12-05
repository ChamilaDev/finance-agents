import { Route, Routes } from "react-router-dom"

import KitPage from "@/features/kit/KitPage"
import StartPage from "@/features/kit/StartPage"

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/kit" element={<KitPage />} />
      <Route path="*" element={<StartPage />} />
    </Routes>
  )
}
