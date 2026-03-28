import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

const AdminOrders = () => {

const { userInfo } = useAuth()

const [orders,setOrders] = useState([])

const fetchOrders = async ()=>{

const res = await fetch(
"http://127.0.0.1:5000/api/orders",
{
headers:{
Authorization:`Bearer ${userInfo.token}`
}
}
)

const data = await res.json()

setOrders(data)

}

useEffect(()=>{
fetchOrders()
},[])

const approveHandler = async(id)=>{

await fetch(
`http://127.0.0.1:5000/api/orders/${id}/approve`,
{
method:"PUT",
headers:{
Authorization:`Bearer ${userInfo.token}`
}
}
)

fetchOrders()

}

return (

<div className="max-w-6xl mx-auto py-10">

<h1 className="text-3xl font-bold mb-6">
Orders
</h1>

{orders.map(order=>(

<div
key={order._id}
className="bg-white p-6 rounded-xl shadow mb-4"
>

<h3 className="font-bold">
Order #{order._id.slice(-6)}
</h3>

<p>Total: ${order.totalPrice}</p>

<p>
Status:
{order.isPaid ? (
<span className="text-green-500 ml-2">
Paid
</span>
) : (
<span className="text-red-500 ml-2">
Pending
</span>
)}
</p>

{order.paymentScreenshot && (

<img
src={`http://127.0.0.1:5000${order.paymentScreenshot}`}
className="w-48 mt-4"
/>

)}

{!order.isPaid && (

<button
onClick={()=>approveHandler(order._id)}
className="bg-green-500 text-white px-4 py-2 mt-4 rounded"
>
Approve Payment
</button>

)}

</div>

))}

</div>

)

}

export default AdminOrders