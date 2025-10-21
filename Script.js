async function apicall(){
    let result=await fetch(" https://meowfacts.herokuapp.com/");
    let finalresult= await result.json()
    let ultimateresult=finalresult.data[0]
    //console.log(ultimateresult)
    document.getElementById('content').innerText=ultimateresult
}
// let finalresult={
//     data:["cat is an animal"]
// }