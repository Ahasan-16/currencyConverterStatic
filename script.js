// const url="https://meowfacts.herokuapp.com/";

// const btn=document.querySelector(".btn");

// const meofact=document.querySelector("body");


// console.dir(meofact);
// const meofactFunction=async ()=>{
//     const response=await fetch(url);
//     const data=await response.json();
//     meofact.innerText=data.data;
// }
// btn.addEventListener("click",meofactFunction);
const select = document.querySelectorAll("select");


console.log(select);



for (let node of select) {
    for (let list in countryList) {
        const opt = document.createElement("option");
        opt.innerText = list;
        if(node.name==="from" && list==="USD")
        {
            opt.selected="selected";
        }
        else if(node.name==="to" && list==="BDT")
        {
            opt.selected="selected";
        }
        node.append(opt);
        
    }
    node.addEventListener("change",(evt)=>{
        console.log(countryList[evt.target.value]);
        const img = evt.target.parentElement.querySelector("img");
        console.log(evt);
        console.log(evt.target);
        console.log(evt.target.parentElement);
        img.src=`https://flagsapi.com/${countryList[evt.target.value]}/flat/64.png`;
    })
}



const selects=document.querySelector("select");
selects.addEventListener("change",(evt)=>{
    // img.src=`https://flagsapi.com/IN/flat/64.png`;
    console.log(evt.target);
})

// const toselect = document.querySelector("select");
// for (let list in countryList) {
//     const option = document.createElement("option");
//     option.innerText = list;
//     fromselect.append(option);
//      toselect.append(option);
// }
