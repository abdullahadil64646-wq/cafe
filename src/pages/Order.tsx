import { useState } from 'react'
import { createOrder, type CartRow } from '@/api/orders'


export default function OrderPage() {
const [cafeId, setCafeId] = useState('')
const [itemId, setItemId] = useState('')
const [qty, setQty] = useState(1)
const [price, setPrice] = useState(500)


const submit = async () => {
const cart: CartRow[] = [{ menu_item_id: itemId, qty, unit_price: price }]
const id = await createOrder(cafeId, cart)
alert('Order created: ' + id)
}


return (
<div className="p-6 space-y-2">
<h1 className="text-xl font-semibold">Create Order (demo)</h1>
<input className="input" placeholder="cafe_id" value={cafeId} onChange={e=>setCafeId(e.target.value)} />
<input className="input" placeholder="menu_item_id" value={itemId} onChange={e=>setItemId(e.target.value)} />
<input className="input" type="number" value={qty} onChange={e=>setQty(+e.target.value)} />
<input className="input" type="number" value={price} onChange={e=>setPrice(+e.target.value)} />
<button className="btn" onClick={submit}>Place Order</button>
</div>
)
}
