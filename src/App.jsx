import React from "react"
import Dashboard from "./pages/Dashboard"
import { Route, Routes } from "react-router-dom"
import HighRiskDeliveryModal from "./pages/HighRiskDeliveryModal"

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/delivery/:deliveryId" element={<HighRiskDeliveryModal />} />
      {/* <Route path="*" element={<NotFound />} /> */}
    </Routes>
  )
}
