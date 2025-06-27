
import ProductCard from "../components/ProductCard";
import products from "../data/products";
const ShopPage = () => {
  

  const whatsappNumber = '27676599565';
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=Hey%20there%20I'm%20interested%20in%20placing%20an%20order.`;

  return(
    <section className="shop-section">
        <h2 className="shop-heading">
          WELCOME TO THE STORE.
        </h2>
        <p className="store-sub-heading">
          Let's Find Something You'll Love!
        </p>
        <div className="product-row">
          {products.map((product, i)=>(
            <ProductCard product={product} key={i}/>
          ))}
        </div>
    </section>
  );
};

export default ShopPage;