import { useState } from 'react'
import { createReservation } from '@/api/reservations'


export default function ReservationPage() {
const [cafeId, setCafeId] = useState('')
const [name, setName] = useState('')
const [phone, setPhone] = useState('')
const [email, setEmail] = useState('')
const [party, setParty] = useState(2)
const [whenIso, setWhenIso] = useState('')


const submit = async () => {
await createReservation({
cafe_id: cafeId,
name,
phone,
email,
party_size: party,
reserved_for_iso: whenIso,
})
alert('Reservation requested!')
}


return (
<div className="p-6 space-y-2">
<h1 className="text-xl font-semibold">Reservation (demo)</h1>
<input className="input" placeholder="cafe_id" value={cafeId} onChange={e=>setCafeId(e.target.value)} />
<input className="input" placeholder="name" value={name} onChange={e=>setName(e.target.value)} />
<input className="input" placeholder="phone" value={phone} onChange={e=>setPhone(e.target.value)} />
<input className="input" placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} />
<input className="input" placeholder="reserved_for ISO (e.g., 2025-08-27T15:00:00Z)" value={whenIso} onChange={e=>setWhenIso(e.target.value)} />
<input className="input" type="number" min={1} value={party} onChange={e=>setParty(+e.target.value)} />
<button className="btn" onClick={submit}>Book</button>
</div>
)
}
