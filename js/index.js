var sitenameinput = document.getElementById("sitename");
var siteurlinput = document.getElementById("siteurl");
var addbtn=document.getElementById("addbtn");
 var regex={
        sitename:{
           value:/^[A-Z][a-z0-9]{5,20}$/, 
           isvalid:false
        },
        
       siteurl:{
        value:/^(https?:\/\/)?([\w.-]+)\.([a-z]{2,})([\/\w .-])\/?$/,
        isvalid:false
       }
    }
var bookmarks = [];

if(localStorage.getItem("bookmark")!==null){
    bookmarks=JSON.parse(localStorage.getItem("bookmark"))
    displayfunction()
}


//add function

function addbookmark() {
    var bookmark = {
        id:bookmarks.length,
        sitename: sitenameinput.value,
        siteurl: siteurlinput.value

    }
    bookmarks.push(bookmark);
    displayfunction();
    localStorage.setItem("bookmark",JSON.stringify(bookmarks))

    clearform()
}

function displayfunction() {
    var cartona = '';
    for (var i = 0; i < bookmarks.length; i++) {
      if(bookmarks[i]==null){
        continue
      }

        cartona += ` <tr>
       
      <th scope="row">${i + 1}</th>
      <td>${bookmarks[i].sitename}</td>
    
      <td><button onclick="gotourl(this)" value="${bookmarks[i].siteurl}"  type="button "  class=" button1 btn btn-success  px-1 text-white "><i class="fa-solid fa-eye"></i>visit</button></td>
      <td><button onclick="deleteitembyid(${bookmarks[i].id})"   type="button "  class=" button2 btn btn-danger px-1 text-white "><i class="fa-solid fa-trash"></i>Delete</button>
    </tr>
   `
    }
    document.getElementById("tbody").innerHTML = cartona
    
}

function gotourl(link) {

    window.open(link.value)
}


 function deleteitembyid(id){
    bookmarks[id]=null;
    displayfunction()
     localStorage.setItem("bookmark",JSON.stringify(bookmarks))
 }

   function clearform(){
    sitenameinput.value="";
    siteurlinput.value="";

    sitenameinput.classList.remove("is-valid")
    siteurlinput.classList.remove("is-valid")
     addbtn.disabled=true;
   }

 function validationofinputs(element){
   

     if(regex[element.id].value.test(element.value)){
        element.classList.add("is-valid")
        element.classList.remove("is-invalid")
        regex[element.id].isvalid=true
        element.nextElementSibling.classList.replace("d-block", "d-none");
     }
     else{
        element.classList.add("is-invalid")
        element.classList.remove("is-valid")
        regex[element.id].isvalid=false
        element.nextElementSibling.classList.replace("d-none", "d-block");
     }
     if (element.value==""){
     element.classList.add("is-invalid")
     regex[element.id].isvalid=false
    
     }
    
     togglebtn()

 }



 function togglebtn(){
  if(regex.sitename.isvalid==true&&regex.siteurl.isvalid==true){
    addbtn.disabled=false
  }
  else{
    addbtn.disabled=true;
  }
 }

