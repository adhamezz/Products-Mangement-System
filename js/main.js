// ^ ### html element
var productNameInput = document.getElementById("productName");
 var productCatogeryInput = document.getElementById("productCatogery");
 var productPriceInput = document.getElementById("productPrice");
 var productDescraptionInput = document.getElementById("productDescraption");
 var productImageInput = document.getElementById("productImage");
 var productContainer = document.getElementById("productContainer"); 
 var searchProductsInput = document.getElementById("searchProductsInput");

 // & ### app variable 

// if(localStorage.getItem("productlist") !== null)
//    {
//   var productList = JSON.parse(localStorage.getItem ("productlist"));
//    }
//     else
//    {
//     var productList = [];
//   }
  var productList = JSON.parse(localStorage.getItem ("productlist")) || [] ;

displayAllProduct()

 



// * ### function 
function addProduct() {
    var product = {
        name:  productNameInput.value,
        catogery: productCatogeryInput.value,
        price: productPriceInput.value,
        descraption: productDescraptionInput.value,
        imageSrc : productImageInput.files[0].name


    
    }
    productList.push(product);
    localStorage.setItem("productlist" , JSON.stringify(productList));
    displayProducts(productList.length -1)
    
}
function displayProducts(index) {
    var productCard = ` <div class="col-md-3">
        <div class="rounded overflow-hidden card0 ">
<img src="images/${productList[index].imageSrc}" alt="" class="w-100 card-img" />
          <div class="card-content p-3">
            <div class="d-flex justify-content-between pt-3">
              <h5>${productList[index].name}</h5>
              <span> ${productList[index].price} </span>
            </div>
            <div>
              <i class="fa-solid fa-tags"></i>
              <span>${productList[index].catogery}</span>
              <p>${productList[index].descraption}</p>
            </div>
            <div>
              <button type="button" class="btn btn-outline-warning">UPDATE</button>
              <button type="button" class="btn btn-outline-danger" onclick="deleteProduct(${index})" >DELETE</button>
            </div>
          </div>
        </div>
      </div>`
    productContainer.innerHTML += productCard ;
}
function displayAllProduct(){
  for (var i =0 ; i < productList.length ; i++) {
  displayProducts(i);
}
}
function deleteProduct(index) {
  productList.splice(index,1)
  localStorage.setItem("productlist", JSON.stringify(productList) );
  productContainer.innerHTML = "";
  displayAllProduct();

}
function searchProducts (){
  productContainer.innerHTML = "";
  var searchKeyword = searchProductsInput.value;
  for(var i = 0 ; i<productList.length; i++){
    if (productList[i].name.includes(searchKeyword)) {
      displayProducts(i)
    }
  }
}