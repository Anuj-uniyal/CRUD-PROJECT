  let editRow = null;


  function addUsers(){
        let name=document.getElementById("txtUserName").value;
        let age=document.getElementById("txtUserAge").value;
        let email=document.getElementById("txtUserEmail").value;

        if(editRow != null){

        editRow.cells[0].innerHTML = name;
        editRow.cells[1].innerHTML = age;
        editRow.cells[2].innerHTML = email;

        editRow = null;
        }
        else{
        let tr=document.createElement("tr");
        let tableBody = document.getElementById("tableBody");

        tr.innerHTML=`
                <td>${name}</td>
                <td>${age}</td>
                <td>${email}</td>
                <td><button onclick="deleteUser(this)" style="color:white;background-color:red">DELETE</button><button onclick="updateUser(this)" style="color:black;background-color:yellow">UPDATE</button></td>`
        tableBody.append(tr);
        }
        
        document.getElementById("txtUserName").value="";
        document.getElementById("txtUserAge").value="";
        document.getElementById("txtUserEmail").value="";
        

        }


     function deleteUser(btnDelete){
       let x= btnDelete.parentElement.parentElement;
       x.remove();
        }


     function updateUser(btnUpdate){
        let row=btnUpdate.parentElement.parentElement;
        editRow=row;
        document.getElementById("txtUserName").value=row.cells[0].innerHTML;
        document.getElementById("txtUserAge").value= row.cells[1].innerHTML;
        document.getElementById("txtUserEmail").value =row.cells[2].innerHTML;
        }
 
