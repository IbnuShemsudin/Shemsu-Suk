import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const TelebirrPayment = ({ orderId }) => {

const { userInfo } = useAuth()

const [file,setFile] = useState(null)

const uploadScreenshot = async () => {

const formData = new FormData()

formData.append("image", file)

const upload = await fetch(
"http://127.0.0.1:5000/api/upload",
{
method:"POST",
body: formData
}
)

const data = await upload.json()

await fetch(
`http://127.0.0.1:5000/api/orders/${orderId}/pay`,
{
method:"PUT",
headers:{
"Content-Type":"application/json",
Authorization:`Bearer ${userInfo.token}`
},
body: JSON.stringify({
screenshot: data.image
})
}
)

alert("Payment Submitted Successfully")

}

return (

<div className="max-w-3xl mx-auto p-8">

<h1 className="text-3xl font-bold mb-6">
Pay With Telebirr
</h1>

<div className="bg-green-100 p-6 rounded-xl mb-6">

<h2 className="text-xl font-bold">
Telebirr Number
</h2>

<p className="text-2xl font-bold mt-2">
0912345678
</p>

<p className="text-gray-600 mt-2">
Send Screenshot After Payment
</p>

</div>

<input
type="file"
onChange={(e)=>setFile(e.target.files[0])}
/>

<button
onClick={uploadScreenshot}
className="bg-green-500 text-white px-6 py-3 rounded-xl mt-4"
>
Upload Screenshot
</button>

</div>

)

}

export default TelebirrPayment