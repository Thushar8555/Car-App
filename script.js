function storedata(){
    const carname=document.getElementById('carnames').value
    const carprice=document.getElementById('carprices').value
    const carkey=document.getElementById('keys').value

    if(carname =='' || carprice=='' || carkey==""){
        alert('All fills required')
    }
    else{

    cars={
        brand:carname,
        price:carprice,
        key:carkey
    }
}
if(cars.key in localStorage){
    alert("alreade exist")
}else{
    localStorage.setItem(cars.key,JSON.stringify(cars))
    alert('Car Details added succes')
    carnames.value=''
    carprices.value=''
    keys.value=''

}
}

function retrivedata(){
    const key2=retrivedatas.value
    cars=JSON.parse(localStorage.getItem(key2))
    

    result.innerHTML=`
    <div class="bg-white p-5 mt-5 rounded-xl border">
        <h1>Car Details</h1>
        <ul>
            <li>${cars.brand}</li>
            <li>${cars.price}</li>

        </ul>
    </div>
    `
  retrivedatas.value=''

        
}

function removedata(){
    const key3=remove.value
    if(key3 in localStorage){
        localStorage.removeItem(key3)
        remove.value=''
    }else{
        alert('data not avilable')

    }

}

function clearbutton(){
    localStorage.clear()
}
