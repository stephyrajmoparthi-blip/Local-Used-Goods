import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Minus, Plus, X, ShoppingBag, Gift, Truck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/hooks/use-toast';

const Cart = () => {
  const { state, removeItem, updateQuantity, clearCart } = useCart();
  const [promoCode, setPromoCode] = useState('');
  const [shippingOption, setShippingOption] = useState('standard');
  const { toast } = useToast();

  const shippingOptions = [
    { value: 'standard', label: 'Standard Shipping', price: 12.99, days: '5-7 business days' },
    { value: 'express', label: 'Express Shipping', price: 24.99, days: '2-3 business days' },
    { value: 'overnight', label: 'Overnight Shipping', price: 39.99, days: '1 business day' },
  ];

  const selectedShipping = shippingOptions.find(option => option.value === shippingOption);
  const subtotal = state.total;
  const tax = subtotal * 0.08; // 8% tax rate
  const shipping = selectedShipping?.price || 0;
  const total = subtotal + tax + shipping;

  const handleQuantityChange = (itemId: string, newQuantity: number) => {
    if (newQuantity < 1) {
      removeItem(itemId);
    } else {
      updateQuantity(itemId, newQuantity);
    }
  };

  const handleApplyPromo = () => {
    // Simulate promo code validation
    if (promoCode.toLowerCase() === 'save10') {
      toast({
        title: "Promo code applied!",
        description: "You saved 10% on your order.",
      });
    } else if (promoCode) {
      toast({
        title: "Invalid promo code",
        description: "Please check your promo code and try again.",
        variant: "destructive",
      });
    }
  };

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <h1 className="font-serif text-3xl font-light mb-8">Shopping Cart</h1>
          
          <div className="text-center py-20">
            <ShoppingBag className="h-24 w-24 text-muted-foreground mx-auto mb-6" />
            <h2 className="font-serif text-2xl font-light mb-4">Your cart is empty</h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              Discover beautiful art prints and canvas pieces to transform your space.
            </p>
            <Link to="/gallery">
              <Button size="lg" variant="gallery">
                Continue Shopping
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-serif text-3xl font-light">Shopping Cart</h1>
          <Button
            variant="outline"
            onClick={clearCart}
            className="text-destructive hover:text-destructive"
          >
            Clear Cart
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {state.items.map((item) => {
              const sizePrice = item.product.sizes.find(s => s.size === item.size)?.price || item.product.price;
              const lineTotal = sizePrice * item.quantity;

              return (
                <div key={item.id} className="art-card p-6 rounded-lg">
                  <div className="flex flex-col sm:flex-row gap-4">
                    {/* Product Image */}
                    <div className="w-full sm:w-32 h-32 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <Link 
                            to={`/product/${item.product.id}`}
                            className="font-serif text-lg font-medium hover:text-primary transition-colors"
                          >
                            {item.product.name}
                          </Link>
                          <p className="text-sm text-muted-foreground">by {item.product.seller}</p>
                          <p className="text-sm text-muted-foreground">Size: {item.size}</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeItem(item.id)}
                          className="text-muted-foreground hover:text-destructive"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>

                      <div className="flex items-center justify-between">
                        {/* Quantity Controls */}
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-12 text-center">{item.quantity}</span>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>

                        {/* Price */}
                        <div className="text-right">
                          <p className="font-medium">${lineTotal.toFixed(2)}</p>
                          <p className="text-sm text-muted-foreground">${sizePrice} each</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            <div className="art-card p-6 rounded-lg">
              <h3 className="font-serif text-lg font-medium mb-4">Order Summary</h3>
              
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span>Subtotal ({state.itemCount} items)</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>${shipping.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                
                <div className="border-t border-border pt-3 flex justify-between font-medium text-base">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Shipping Options */}
            <div className="art-card p-6 rounded-lg">
              <h3 className="font-serif text-lg font-medium mb-4">Shipping Options</h3>
              <Select value={shippingOption} onValueChange={setShippingOption}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {shippingOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      <div className="flex justify-between items-center w-full">
                        <div>
                          <p className="font-medium">{option.label}</p>
                          <p className="text-xs text-muted-foreground">{option.days}</p>
                        </div>
                        <span className="ml-4">${option.price}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Promo Code */}
            <div className="art-card p-6 rounded-lg">
              <h3 className="font-serif text-lg font-medium mb-4">Promo Code</h3>
              <div className="flex space-x-2">
                <Input
                  placeholder="Enter promo code"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                />
                <Button variant="outline" onClick={handleApplyPromo}>
                  Apply
                </Button>
              </div>
            </div>

            {/* Checkout Button */}
            <Button size="lg" className="w-full" variant="gallery">
              <Gift className="h-4 w-4 mr-2" />
              Proceed to Checkout
            </Button>

            {/* Security Note */}
            <div className="text-center text-xs text-muted-foreground">
              <div className="flex items-center justify-center space-x-1 mb-2">
                <Truck className="h-3 w-3" />
                <span>Free shipping on orders over $150</span>
              </div>
              <p>Secure checkout with SSL encryption</p>
            </div>
          </div>
        </div>

        {/* Continue Shopping */}
        <div className="mt-8 text-center">
          <Link to="/gallery">
            <Button variant="outline">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;