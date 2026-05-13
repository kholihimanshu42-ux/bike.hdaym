const vehicles = [

{
name:'Yamaha R15',
price:'₹1.8 Lakh',
mileage:'45 km/l',
speed:'140 km/h',
engine:'155cc',
image:'https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=1200&auto=format&fit=crop'
},

{
name:'BMW S1000RR',
price:'₹21 Lakh',
mileage:'16 km/l',
speed:'300 km/h',
engine:'999cc',
image:'https://images.unsplash.com/photo-1580310614729-ccd69652491d?q=80&w=1200&auto=format&fit=crop'
},

{
name:'KTM Duke 390',
price:'₹3.2 Lakh',
mileage:'30 km/l',
speed:'170 km/h',
engine:'390cc',
image:'https://images.unsplash.com/photo-1558980394-df3fdb6e9a82?q=80&w=1200&auto=format&fit=crop'
},

{
name:'Lamborghini Huracan',
price:'₹4 Crore',
mileage:'7 km/l',
speed:'325 km/h',
engine:'5204cc',
image:'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?q=80&w=1200&auto=format&fit=crop'
},

{
name:'Tesla Model S',
price:'₹1.5 Crore',
mileage:'650km Range',
speed:'250 km/h',
engine:'Electric',
image:'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop'
}

];

/* MAKE 40+ VEHICLES */

while(vehicles.length < 40){

  vehicles.push(...vehicles.slice(0,5));

}

const container=document.getElementById('container');

const popup=document.getElementById('popup');

const orderPopup=document.getElementById('orderPopup');

const search=document.getElementById('search');

/* SHOW VEHICLES */

function showVehicles(data){

  container.innerHTML='';

  data.forEach(vehicle=>{

    container.innerHTML += `

    <div class="card">

      <img src="${vehicle.image}">

      <div class="cardContent">

        <h3>${vehicle.name}</h3>

        <p>${vehicle.price}</p>

        <button onclick='showDetails(${JSON.stringify(vehicle)})'>
        View Details
        </button>

      </div>

    </div>

    `;

  });

}

showVehicles(vehicles);

/* DETAILS */

function showDetails(vehicle){

  popup.style.display='flex';

  document.getElementById('popupImage').src=vehicle.image;

  document.getElementById('popupTitle').innerText=vehicle.name;

  document.getElementById('popupPrice').innerText='Price : '+vehicle.price;

  document.getElementById('popupMileage').innerText='Mileage : '+vehicle.mileage;

  document.getElementById('popupSpeed').innerText='Top Speed : '+vehicle.speed;

  document.getElementById('popupEngine').innerText='Engine : '+vehicle.engine;

}

/* CLOSE */

document.getElementById('closeBtn').onclick=function(){

  popup.style.display='none';

}

/* SEARCH */

search.addEventListener('keyup',()=>{

  const filtered=vehicles.filter(vehicle=>

    vehicle.name.toLowerCase().includes(
      search.value.toLowerCase()
    )

  );

  showVehicles(filtered);

});

/* BUY */

document.getElementById('buyBtn').onclick=function(){

  orderPopup.style.display='flex';

}

/* CONFIRM */

document.getElementById('confirmOrder').onclick=function(){

  const name=document.getElementById('name').value;

  const phone=document.getElementById('phone').value;

  const address=document.getElementById('address').value;

  if(name==='' || phone==='' || address===''){

    alert('Please Fill All Details');

  }

  else{

    document.getElementById('success').innerHTML=
    '✅ ORDER CONFIRMED SUCCESSFULLY';

  }

}

/* LOADER */

window.onload=function(){

  setTimeout(()=>{

    document.getElementById('loader').style.display='none';

  },5000);

}