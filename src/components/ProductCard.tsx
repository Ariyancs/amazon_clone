import { Star } from "lucide-react";
import { Link } from "react-router-dom";
import { Product } from "@/data/products";
import { Badge } from "./ui/badge";

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <Link to={`/product/${product.id}`}>
      <div className="bg-card border rounded-lg p-4 hover:shadow-lg transition-shadow h-full flex flex-col">
        <div className="relative mb-4">
          {product.badge && (
            <Badge className="absolute top-2 left-2 bg-primary text-primary-foreground">
              {product.badge}
            </Badge>
          )}
          {product.deal && (
            <Badge className="absolute top-2 right-2 bg-deal-red text-white">
              Deal
            </Badge>
          )}
          <img
            src={product.image}
            alt={product.name}
            className="w-full aspect-square object-cover rounded"
          />
        </div>

        <h3 className="font-medium text-sm mb-2 line-clamp-2 flex-1">
          {product.name}
        </h3>

        <div className="flex items-center gap-1 mb-2">
          <div className="flex items-center">
            <span className="text-sm font-semibold mr-1">{product.rating}</span>
            <Star className="h-4 w-4 fill-primary text-primary" />
          </div>
          <span className="text-xs text-muted-foreground">
            ({product.reviews.toLocaleString()})
          </span>
        </div>

        <div className="space-y-1">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-semibold">
              ₹{product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <>
                <span className="text-sm text-muted-foreground line-through">
                  ₹{product.originalPrice.toLocaleString()}
                </span>
                <span className="text-sm text-deal-red font-semibold">
                  ({discount}% off)
                </span>
              </>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};
