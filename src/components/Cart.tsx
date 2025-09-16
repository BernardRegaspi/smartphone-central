import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '@/hooks/useCart';

export function Cart() {
  const { items, removeFromCart, updateQuantity, clearCart, totalPrice, totalItems } = useCart();

  if (items.length === 0) {
    return (
      <div className="flex h-full flex-col">
        <SheetHeader>
          <SheetTitle>Shopping Cart</SheetTitle>
        </SheetHeader>
        
        <div className="flex flex-1 flex-col items-center justify-center space-y-4">
          <ShoppingBag className="h-16 w-16 text-muted-foreground" />
          <p className="text-muted-foreground">Your cart is empty</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      <SheetHeader>
        <SheetTitle>Shopping Cart ({totalItems} items)</SheetTitle>
      </SheetHeader>
      
      <div className="flex-1 space-y-4 py-4">
        {items.map(({ product, quantity }) => (
          <div key={product.id} className="space-y-3">
            <div className="flex gap-3">
              <img
                src={product.image}
                alt={product.name}
                className="h-16 w-16 rounded-md object-cover"
              />
              
              <div className="flex-1 space-y-1">
                <h4 className="text-sm font-medium leading-tight">{product.name}</h4>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-xs">{product.brand}</Badge>
                  <span className="text-xs text-muted-foreground">{product.storage}</span>
                </div>
                <p className="text-sm font-semibold">${product.price}</p>
              </div>
              
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => removeFromCart(product.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => updateQuantity(product.id, quantity - 1)}
                >
                  <Minus className="h-3 w-3" />
                </Button>
                
                <span className="w-8 text-center text-sm">{quantity}</span>
                
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => updateQuantity(product.id, quantity + 1)}
                >
                  <Plus className="h-3 w-3" />
                </Button>
              </div>
              
              <span className="text-sm font-semibold">
                ${(product.price * quantity).toFixed(2)}
              </span>
            </div>
            
            <Separator />
          </div>
        ))}
      </div>
      
      <div className="space-y-4 border-t pt-4">
        <div className="flex items-center justify-between text-lg font-semibold">
          <span>Total:</span>
          <span>${totalPrice.toFixed(2)}</span>
        </div>
        
        <div className="space-y-2">
          <Button className="w-full" size="lg">
            Checkout
          </Button>
          
          <Button 
            variant="outline" 
            className="w-full" 
            onClick={clearCart}
          >
            Clear Cart
          </Button>
        </div>
      </div>
    </div>
  );
}