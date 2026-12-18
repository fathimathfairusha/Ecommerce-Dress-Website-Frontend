function popup(image, productName, price) {

  const popupremove=document.querySelector('.centre-division');
    if (popupremove){
        popupremove.remove();
    }

    var popmainparent=document.createElement('div');
    popmainparent.setAttribute('class','popup-division-parent');
     document.getElementsByTagName('body')[0].appendChild(popmainparent);

    var maindiv = document.createElement('div');
    maindiv.setAttribute('class', 'centre-division');
    // document.getElementsByTagName('body')[0].appendChild(maindiv);
    popmainparent.appendChild(maindiv);

    


    var popup = document.createElement('div');
    popup.setAttribute('class', 'centre-div-parent');
    maindiv.appendChild(popup);

    var close = document.createElement('a');
    close.setAttribute('class', 'close');
    var closeText = document.createTextNode('X');
    close.appendChild(closeText);
    close.onclick = function () {
        maindiv.remove();
    };
    popup.appendChild(close);

    var popdiv = document.createElement('div');
    popdiv.setAttribute('class', 'popup-div');
    popup.appendChild(popdiv);

    var left = document.createElement('div');
    left.setAttribute('class', 'popup-left-right');
    popdiv.appendChild(left);

    var img = document.createElement('img');
    img.setAttribute('src', image)
    img.setAttribute('class', 'popup-img');
    left.appendChild(img);

    var nameproduct = document.createElement('p');
    nameproduct.setAttribute('class', 'product-name-div');
    var productText = document.createTextNode(productName);
    nameproduct.appendChild(productText);
    left.appendChild(nameproduct);

    var pricerate = document.createElement('p');
    pricerate.setAttribute('class', 'product-price-div');
    var pricetext = document.createTextNode(price);
    pricerate.appendChild(pricetext);
    left.appendChild(pricerate);


    var buttondecrease = document.createElement('div');
    buttondecrease.setAttribute('class', 'button-decrease');
    var pricebutton = document.createElement('button');
    pricebutton.setAttribute('class', 'button-mainas-div');
    var mainasign = document.createTextNode('-');
    pricebutton.appendChild(mainasign);
    buttondecrease.appendChild(pricebutton);
    left.appendChild(buttondecrease);


    buttondecrease.onclick = function () {
        if (quantity <= 1) {
            document.getElementsByClassName('button-centre-div')[0].innerHTML = 1
            document.getElementsByClassName('product-price-div')[0].innerHTML =price
        }

        else {
            quantity--;
            document.getElementsByClassName('button-centre-div')[0].innerHTML = quantity
            document.getElementsByClassName('product-price-div')[0].innerHTML = quantity * price
        }

    }

    var buttoncentre = document.createElement('p');
    buttoncentre.setAttribute('class', 'button-centre-div');
    left.appendChild(buttoncentre);
    var quantity = document.getElementsByClassName('button-centre-div')[0].innerHTML = 1




    var buttonplus = document.createElement('div');
    buttonplus.setAttribute('class', 'button-plus');
    var pricebutton = document.createElement('button');
    pricebutton.setAttribute('class', 'button-plus-division');
    var plussign = document.createTextNode('+');
    pricebutton.appendChild(plussign);
    buttonplus.appendChild(pricebutton);
    left.appendChild(buttonplus);

    buttonplus.onclick = function () {
        quantity++;
        document.getElementsByClassName('button-centre-div')[0].innerHTML = quantity
        document.getElementsByClassName('product-price-div')[0].innerHTML = quantity * price
    }











var right = document.createElement('div');
right.setAttribute('class', 'popup-left-right');
popdiv.appendChild(right);

var rightparent = document.createElement('div');
rightparent.setAttribute('class', 'right-child-div');
right.appendChild(rightparent);

var formtext = document.createElement('p');
formtext.setAttribute('class', 'form-text-div');
var formhead = document.createTextNode('Enter Your Details');
formtext.appendChild(formhead);
right.appendChild(formtext);

var forminput = document.createElement('form');
forminput.setAttribute('class', 'input-box');
var inputbox = document.createElement('input');
inputbox.setAttribute('class', 'input-div');
inputbox.setAttribute('placeholder', 'Your Name');
forminput.appendChild(inputbox);
right.appendChild(forminput);

var addressform = document.createElement('div');
addressform.setAttribute('class', 'address-box');
var addressborder = document.createElement('textarea');
addressborder.setAttribute('class', 'textarea-box');
addressborder.setAttribute('placeholder', 'Address');
addressform.appendChild(addressborder);
right.appendChild(addressform);


var rightbutton = document.createElement('div');
rightbutton.setAttribute('class', 'right-form-button');
var rightbuy = document.createElement('button');
rightbuy.setAttribute('class', 'right-buy-button');
var buttext = document.createTextNode('Buy');
rightbuy.appendChild(buttext);
rightbutton.appendChild(rightbuy);

rightbuy.onclick = function () {
        maindiv.remove();
    };

right.appendChild(rightbutton);



    

}




