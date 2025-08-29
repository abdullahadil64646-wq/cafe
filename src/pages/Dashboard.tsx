import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useIsStaff } from '@/hooks/useCafe'


export default function Dashboard() {
const [params] = useSearchParams()
const cafeId = params.get('cafe') ?? ''
const { data: isStaff, isLoading } = useIsStaff(cafeId)
const [ready, setReady] = useState(false)


useEffect(() => { setReady(true) }, [])
if (!ready) return null


if (!cafeId) return <div className="p-6">Missing ?cafe=ID</div>
if (isLoading) return <div className="p-6">Checking access…</div>
if (!isStaff) return <div className="p-6">No access. Ask an admin to add you to this café.</div>


return (
<div className="p-6 space-y-4">
<h1 className="text-2xl font-semibold">Dashboard</h1>
<p>Welcome, staff/admin! Add your CRUD UI for categories/items here.</p>
{/* TODO: Build forms that call your admin APIs/RPCs */}
</div>
)
}
