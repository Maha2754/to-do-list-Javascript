const inputBox = document.getElementById('input-box')
const listContainer = document.getElementById('list-container')

function addTask() {
    if (inputBox.value === '') {                 //inputbox is empty to come this alert message i mean input box inside any value not to give the alert msg will be come
        alert("You must write something!");
    }
    else {
        let li = document.createElement('li')    //i am create list tag i am type any one that input box after i click button that will be come inside of ul ----style la na ul li ku than style pannirupan right so na inga li element create pannuran antha element ku antha style work aggum 
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li)

        //i will add cross icon end of the each list using span tag so first i will create span tag
        let span = document.createElement('span');
        span.innerHTML = "\u00d7";       //\uood7 this is x this cross icon code
        li.appendChild(span)           //this cross icon come after the list so i will append this croos icon in the list 

    }
    inputBox.value = "";      //ithu enna pannum na itha kodukurathuku munnadi input box la na value type panni add kodtha pinnadium value input box kulla irunthuchu poi athu remove panitu vara type panna ipadi kodukum pothu once type pani add panna input box la ulla value empty agidum list la add agidum ok
saveData()         //every time nama create panura data's browser la store aggum
}

listContainer.addEventListener('click', function (e) {
    //nama list element ta click panna antan element checked agganum i mean antha circle tik agum and element la delte line varum
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");    //checked ngrathu na html la create panna class atha nama commend pannitom but style.css la intha class name ku than code write pannirukom

        //e.target ->li  tag
        //e.target.classList  --  li tag oda class name
    }

    //span la create panna x itha click panna antha list ta remove agidanum
    else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();

        // e.target.parentElement  span oda parent yaru list so<li> element than remove aggum
    }
}, false)   //true or false it is optional


//i will create one task that will be come but once refresh my browser that's are disapper
//so i am store my task in my browser first

function saveData() {
    localStorage.setItem("data", listContainer.innerHTML);   //listcontainer la ullathu data la store agidukum ithu display agganum na getItem use pannanum
}


//setItem nama datas a browser la store mattum pannikum but getItems kodutha than display aggum browser la store anatha

function displayData(){
listContainer.innerHTML = localStorage.getItem("data");
}

displayData()
