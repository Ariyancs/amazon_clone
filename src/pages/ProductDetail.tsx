import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { products } from "@/data/products";
import { useCart } from "@/hooks/useCart";
import { Star, ShoppingCart } from "lucide-react";
import { useParams, Link } from "react-router-dom";
import { toast } from "sonner";

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const { addItem } = useCart();

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="max-w-7xl mx-auto px-4 py-12 text-center">
          <h1 className="text-2xl font-bold mb-4">Product not found</h1>
          <Link to="/">
            <Button>Return to Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    addItem(product);
    toast.success("Added to cart!");
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Product Image */}
          <div className="bg-card border rounded-lg p-8">
            <img
              src={product.image}
              alt={product.name}
              className="w-full rounded-lg"
            />
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold mb-2">{product.name}</h1>
              <Link
                to="/products"
                className="text-sm text-primary hover:underline"
              >
                Visit the Store
              </Link>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <span className="font-semibold">{product.rating}</span>
                <Star className="h-5 w-5 fill-primary text-primary" />
              </div>
              <span className="text-sm text-muted-foreground">
                {product.reviews.toLocaleString()} ratings
              </span>
            </div>

            <div className="border-t border-b py-4 space-y-2">
              <div className="flex items-baseline gap-2">
                <span className="text-sm text-muted-foreground">M.R.P.:</span>
                {product.originalPrice && (
                  <span className="text-sm text-muted-foreground line-through">
                    ₹{product.originalPrice.toLocaleString()}
                  </span>
                )}
              </div>
              <div className="flex items-baseline gap-3">
                <span className="text-sm text-muted-foreground">Price:</span>
                <span className="text-3xl font-semibold text-deal-red">
                  ₹{product.price.toLocaleString()}
                </span>
              </div>
              {discount > 0 && (
                <div className="text-sm">
                  You Save:{" "}
                  <span className="text-deal-red font-semibold">
                    ₹{(product.originalPrice! - product.price).toLocaleString()} (
                    {discount}%)
                  </span>
                </div>
              )}
            </div>

            <div className="space-y-3">
              <Button
                onClick={handleAddToCart}
                className="w-full bg-primary hover:bg-primary/90 h-12 text-base"
              >
                <ShoppingCart className="mr-2 h-5 w-5" />
                Add to Cart
              </Button>
              <Button
                onClick={handleAddToCart}
                className="w-full bg-accent hover:bg-accent/90 h-12 text-base"
              >
                Buy Now
              </Button>
            </div>

            <div className="space-y-4 pt-6">
              <h3 className="font-semibold">About this item</h3>
              <ul className="list-disc pl-5 space-y-2 text-sm">
                <li>High quality product with excellent features</li>
                <li>Fast delivery available across India</li>
                <li>Easy returns and customer support</li>
                <li>Genuine product with warranty</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
