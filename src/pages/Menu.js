import React from "react";

function Menu() {
  const items = [
    { name: "Espresso", price: "₱60.00", img: "https://s.yimg.com/fz/api/res/1.2/4PJ39DMeQo8jWSMltKoRJQ--~C/YXBwaWQ9c3JjaGRkO2ZpPWZpdDtoPTI2MDtxPTgwO3c9MzE0/https://s.yimg.com/zb/imgv1/1fb6e725-5847-35e7-9dc1-084b5fa072df/t_500x300" },
    { name: "Latte", price: "₱75.00", img: "https://s.yimg.com/fz/api/res/1.2/8FWOzJD5A7IXWh_maQZypg--~C/YXBwaWQ9c3JjaGRkO2ZpPWZpdDtoPTI2MDtxPTgwO3c9MzAw/https://s.yimg.com/zb/imgv1/b1654a30-1225-35b0-87ed-f84649b9ee29/t_500x300" },
    { name: "Cappuccino", price: "₱70.00", img: "https://s.yimg.com/fz/api/res/1.2/toNrFFSd2jmpZ1JhG1Tm0w--~C/YXBwaWQ9c3JjaGRkO2ZpPWZpdDtoPTI2MDtxPTgwO3c9MzMy/https://s.yimg.com/zb/imgv1/3f736b22-676a-361c-8108-db789b27d857/t_500x300" },
    { name: "Mocha", price: "₱70.00", img: "https://s.yimg.com/fz/api/res/1.2/4PJ39DMeQo8jWSMltKoRJQ--~C/YXBwaWQ9c3JjaGRkO2ZpPWZpdDtoPTI2MDtxPTgwO3c9MzE0/https://s.yimg.com/zb/imgv1/1fb6e725-5847-35e7-9dc1-084b5fa072df/t_500x300" },
  ];

  return (
    <section className="text-center">
      <h2>Our Menu</h2>
      <div className="row">
        {items.map((item, i) => (
          <div key={i} className="col-md-3 mb-4">
            <div className="card">
              <img src={item.img} className="card-img-top" alt={item.name} />
              <div className="card-body">
                <h5>{item.name}</h5>
                <p>{item.price}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
export default Menu;
