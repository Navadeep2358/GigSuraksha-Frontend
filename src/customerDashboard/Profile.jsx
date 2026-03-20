import { useState, useEffect } from "react";
import "./Profile.css";

function Profile(){

const [user,setUser] = useState({});
const [edit,setEdit] = useState(false);
const [preview,setPreview] = useState(null);


/* FETCH PROFILE */

const fetchProfile = ()=>{

const email = JSON.parse(localStorage.getItem("user")).email;

fetch("http://localhost:5000/api/auth/profile",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({email})
})
.then(res=>res.json())
.then(data=>{

if(data.dob){
data.dob = data.dob.split("T")[0];
}

if(data.platform){

const p = data.platform.split(",");

data.swiggy = p.includes("Swiggy");
data.zomato = p.includes("Zomato");
data.uber = p.includes("Uber");
data.ola = p.includes("Ola");
data.blinkit = p.includes("Blinkit");

}

setUser(data);

});

};

useEffect(()=>{
fetchProfile();
},[]);


/* PROFILE IMAGE */

const handleImageUpload = (e)=>{

const file = e.target.files[0];

if(file){

const reader = new FileReader();

reader.onloadend = ()=>{

setPreview(reader.result);

setUser(prev=>({
...prev,
profile_pic:reader.result
}));

};

reader.readAsDataURL(file);

}

};


/* SAVE PROFILE */

const saveProfile = async ()=>{

const platforms=[];

if(user.swiggy) platforms.push("Swiggy");
if(user.zomato) platforms.push("Zomato");
if(user.uber) platforms.push("Uber");
if(user.ola) platforms.push("Ola");
if(user.blinkit) platforms.push("Blinkit");

await fetch("http://localhost:5000/api/auth/update-profile",{

method:"PUT",
headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
...user,
platform:platforms.join(","),
profile_pic:user.profile_pic
})

});

alert("Profile Updated");

setEdit(false);
fetchProfile();

};


return(

<div className="profile-container">


{/* LEFT SIDEBAR */}

<div className="profile-sidebar">

<img
src={
preview ||
user.profile_pic ||
"https://cdn-icons-png.flaticon.com/512/149/149071.png"
}
alt="profile"
className="profile-avatar"
/>

{edit && (
<input type="file" onChange={handleImageUpload}/>
)}

<h3 className="profile-name">{user.name}</h3>

<p className="profile-email">{user.email}</p>

</div>



{/* RIGHT CONTENT */}

<div className="profile-content">

<h3 className="profile-section-title">Personal Details</h3>

<div className="profile-grid">

<input value={user.name||""} disabled={!edit}
onChange={(e)=>setUser({...user,name:e.target.value})}
placeholder="Name"
/>

<input value={user.mobile||""} disabled={!edit}
onChange={(e)=>setUser({...user,mobile:e.target.value})}
placeholder="Mobile"
/>

<input type="date" value={user.dob||""} disabled={!edit}
onChange={(e)=>setUser({...user,dob:e.target.value})}
/>

<input value={user.city||""} disabled={!edit}
onChange={(e)=>setUser({...user,city:e.target.value})}
placeholder="City"
/>

<input value={user.state||""} disabled={!edit}
onChange={(e)=>setUser({...user,state:e.target.value})}
placeholder="State"
/>

<input value={user.pincode||""} disabled={!edit}
onChange={(e)=>setUser({...user,pincode:e.target.value})}
placeholder="Pincode"
/>

<input value={user.address||""} disabled={!edit}
onChange={(e)=>setUser({...user,address:e.target.value})}
placeholder="Address"
/>

</div>



<h3 className="profile-section-title">Vehicle Details</h3>

<div className="profile-grid">

<select value={user.vehicle_type||""} disabled={!edit}
onChange={(e)=>setUser({...user,vehicle_type:e.target.value})}>
<option value="">Select Vehicle Type</option>
<option value="Bike">Bike</option>
<option value="Scooter">Scooter</option>
<option value="Car">Car</option>
</select>

<input value={user.vehicle_model||""} disabled={!edit}
onChange={(e)=>setUser({...user,vehicle_model:e.target.value})}
placeholder="Vehicle Model"
/>

<input value={user.vehicle_number||""} disabled={!edit}
onChange={(e)=>setUser({...user,vehicle_number:e.target.value})}
placeholder="Vehicle Number"
/>

</div>



<h3 className="profile-section-title">Platform</h3>

<div className="platform-list">

<label><input type="checkbox" checked={user.swiggy||false} disabled={!edit}
onChange={(e)=>setUser({...user,swiggy:e.target.checked})}/> Swiggy</label>

<label><input type="checkbox" checked={user.zomato||false} disabled={!edit}
onChange={(e)=>setUser({...user,zomato:e.target.checked})}/> Zomato</label>

<label><input type="checkbox" checked={user.uber||false} disabled={!edit}
onChange={(e)=>setUser({...user,uber:e.target.checked})}/> Uber</label>

<label><input type="checkbox" checked={user.ola||false} disabled={!edit}
onChange={(e)=>setUser({...user,ola:e.target.checked})}/> Ola</label>

<label><input type="checkbox" checked={user.blinkit||false} disabled={!edit}
onChange={(e)=>setUser({...user,blinkit:e.target.checked})}/> Blinkit</label>

</div>



<div className="profile-buttons">

{!edit ?

<button className="edit-btn"
onClick={()=>setEdit(true)}>Edit Profile</button>

:

<button className="save-btn"
onClick={saveProfile}>Save Changes</button>

}

</div>


</div>

</div>

);

}

export default Profile;