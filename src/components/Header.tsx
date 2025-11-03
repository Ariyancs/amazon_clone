import { ShoppingCart, Search, MapPin, Menu } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useCart } from "@/hooks/useCart";

export const Header = () => {
  const { items } = useCart();
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-nav-darker px-4 py-2">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="text-2xl font-bold text-white">
              <span className="text-primary">.in</span>
            </div>
          </Link>

          <button className="flex items-center gap-1 text-white hover:opacity-80 transition-opacity">
            <MapPin className="h-5 w-5" />
            <div className="text-left hidden sm:block">
              <div className="text-xs text-muted-foreground">Deliver to</div>
              <div className="text-sm font-semibold">India</div>
            </div>
          </button>

          <div className="flex-1 max-w-2xl">
            <div className="flex">
              <Input
                placeholder="Search Amazon.in"
                className="rounded-r-none border-0 focus-visible:ring-0"
              />
              <Button className="rounded-l-none bg-primary hover:bg-primary/90">
                <Search className="h-5 w-5" />
              </Button>
            </div>
          </div>

          <Link
            to="/cart"
            className="flex items-center gap-2 text-white hover:opacity-80 transition-opacity relative"
          >
            <ShoppingCart className="h-6 w-6" />
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                {itemCount}
              </span>
            )}
            <span className="hidden md:inline font-semibold">Cart</span>
          </Link>
        </div>
      </div>

      <div className="bg-nav-dark px-4 py-2">
        <div className="max-w-7xl mx-auto flex items-center gap-4">
          <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
            <Menu className="h-5 w-5 mr-2" />
            All
          </Button>
          <nav className="hidden md:flex items-center gap-4 text-sm text-white">
            <Link to="/products" className="hover:underline">Today's Deals</Link>
            <Link to="/products" className="hover:underline">Customer Service</Link>
            <Link to="/products" className="hover:underline">Electronics</Link>
            <Link to="/products" className="hover:underline">Fashion</Link>
            <Link to="/products" className="hover:underline">Home & Kitchen</Link>
          </nav>
        </div>
      </div>
    </header>
  );
};
