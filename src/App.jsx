import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import DetailView from './pages/DetailView'
import Sidebar from './components/Sidebar'
import ErrorBoundary from './components/ErrorBoundary'


export default function App(){
return (
<div className="app-shell">
<Sidebar />
<main className="main-area">
<ErrorBoundary>
<Routes>
<Route path="/" element={<Dashboard/>} />
<Route path="/details" element={<DetailView/>} />
</Routes>
</ErrorBoundary>
</main>
</div>
)
}