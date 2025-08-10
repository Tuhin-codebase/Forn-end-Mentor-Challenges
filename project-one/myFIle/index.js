/**
 * Title: a Chlange in Front-end Mentor Accpet ? 
 * descriptio: create a full project use html, css, javascript,
 * Author: Tuhin Ali
 * date: 9, aug, 2025  
 */

// select all items 
const avatorButton = document.querySelector(".avator-button");
const avatorImg = document.getElementById("avator-img");
const dragDarp = document.querySelector(".drag-darp");
const body = document.querySelector(".body");
const from = document.getElementById("from-submit");
const allInput = document.querySelectorAll("#input-value");
const submitButton = document.getElementById("btn-from");
const fromLabel = document.querySelectorAll("#label");
const infoImg = document.getElementById('infoImg');
const comInfo = document.querySelector('.complateDiv');
const container = document.querySelector(".container");


// function creation 
function complateFunction () {
  container.style.display = "none";
  comInfo.style.display = "block";
}
function init() {
   avatorButton.style.opacity = "0";
   avatorImg.src = "./image/icon-upload.svg";
}

function dragDarpClick () {
    dragDarp.addEventListener("click",ClickFunction);
    avatorButton.addEventListener("click", toggleFunction);
    // from default beavier 
    from.addEventListener("click", (event) => {
        event.preventDefault();
    } );
    
    submitButton.addEventListener("click", () => {
        submitFunction(allInput, fromLabel)
    });

    function ClickFunction() {
        avatorButton.style.opacity = "1.0";
        avatorImg.src = "./image/image-avatar.jpg";
        dragDarp.style.display = 'none';
        infoImg.style.color = '#675a5a';
    }

    function toggleFunction() {
         avatorButton.style.opacity = "0";
        avatorImg.src = "./image/icon-upload.svg";
        dragDarp.style.display = 'block';
       infoImg.style.color = 'red';
    }

   function submitFunction (input, Label) {
    input.forEach(el => {
        if(el.value === "") {
            // console.log("blank");
          Label.forEach(el => {
            el.style.color = 'red';
            console.log("true");
          })  ;
        } else {
             Label.forEach(el => {
            el.style.color = '#544d4dff';
          });
            console.log("false");
         complateFunction();
        }
    });
   }
}



// function invection 
init();
dragDarpClick();

// from check valid or invalid 
