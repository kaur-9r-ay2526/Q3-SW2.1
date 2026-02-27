// function for Discount Button
function locations() {
    // declare variables
    let budgetValue = document.getElementById("budgerprice").value;
    // compute for the 20% discount
    let discountValue = Number (budgetValue * .2).toFixed(2);

     document.getElementById("brands").innerHTML = `
    <div class="container text-center bg-secondary p-4 m-3 rounded" style="width: 30%;">
            <h2 >Reccomended Brands:</h2>
            <button type="button" class="btn btn-primary mt-3">Acer</button>
            <button type="button" class="btn btn-primary mt-3">Asus</button>
            <button type="button" class="btn btn-primary mt-3">Lenovo</button><br><br>
            <h2> Eligible Discount: <span class="badge bg-secondary">${Discounted Price}</span></h2>
        </div>;`;

    
}

    // display output using JS Method
    function Locations(){
   document.getElementById("location").innerHTML = `<div class="container text-center bg- p-4 m-3 rounded" style="width: 30%; bg-color: info;">
            <p>VillMan Computers has several branches across Metro Manila (NCR), primarily located within major SM Malls and commercial centers. Key locations include SM North EDSA (Annex), SM Megamall, SM Mall of Asia, Glorieta 2 (Makati), VMall Greenhills, Market! Market! (Taguig), SM Fairview, and SM Center Pasig</p>

            </div>`;
    }
    

