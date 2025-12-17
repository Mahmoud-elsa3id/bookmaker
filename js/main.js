var nameinput = document.getElementById('name');
var urlinput = document.getElementById('url');
var addbtn= document.getElementById("addBtn");

var tablebody = document.getElementById('tablebody')

var bookMarks;
var mainIndex =0;

if(localStorage.getItem('bookMarks')==null){
    bookMarks=[]
}else{    bookMarks=JSON.parse(localStorage.getItem('bookMarks'))
    displaybook(bookMarks)

}

var nameRegex = /^[A-Za-z_]{1,}$/
function isNameValid(){
    if(nameRegex.test(nameinput.value)){
        return true;
    }else{
        return false;
    }
}
var urlRegex = /^(https:\/\/)?(www\.)?[A-Za-z0-9_\.]{1,}\.[a-z]{3}$/
function isurlValid(){
    if(urlRegex.test(urlinput.value)){
        return true;
    }else{
        return false;
    }
}


nameinput.onkeyup = function(){
    if(isurlValid() == true && isNameValid() == true){
addbtn.removeAttribute("disabled")
    }else{
    addbtn.disabled="true"
}
}
urlinput.onkeyup = function(){
    if(isurlValid() == true && isNameValid() == true){
addbtn.removeAttribute("disabled")
    }else{
    addbtn.disabled="true"
}
}


addbtn.onclick = function(){
   if(addbtn.innerHTML =="Update"){
addbtn.innerHTML ="Submit"
var bookMark ={
        name:nameinput.value,
        url:urlinput.value,
    }
    bookMarks.splice(mainIndex,1,bookMark)
   }else{
var bookMark ={
        name:nameinput.value,
        url:urlinput.value,
    }
    bookMarks.push(bookMark)

   }
    

localStorage.setItem("bookMarks",JSON.stringify(bookMarks));
displaybook(bookMarks);
clearData();
}



function displaybook(anyArray){
    var marks=``
    for(var i = 0 ; i<anyArray.length;i++){
      marks+=`
 <tr>
 <td>${anyArray[i].name}</td>
 <td><button class="btn btn-success text-light">visit</botton></td>
 <td><button onclick="updateBook(${i})" class="btn btn-info">update</botton></td>
 <td><button onclick="deleteBook(${i})" class="btn btn-danger">delete</botton></td>
 
 </tr>
      `  
    }
    tablebody.innerHTML=marks;
}


function deleteBook(index){
    bookMarks.splice(index,1)
    localStorage.setItem("bookMarks",JSON.stringify(bookMarks));

    displaybook(bookMarks)

}

function clearData(){
    nameinput.value=""
    urlinput.value=""
}


function updateBook(index){
nameinput.value = bookMarks[index].name;
urlinput.value = bookMarks[index].url;
addbtn.innerHTML="Update";
mainIndex=index;
}

function search(term){
    var wantedBook=[];
    for(var i = 0 ;i<bookMarks.length;i++){
        if(bookMarks[i].name.tolowereCase().includes(term)){
            wantedBook.push(bookMarks[i])
        }
    }
    displaybook(wantedBook)
}