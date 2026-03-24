import { Plus, Minus, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { useCart } from '@/context/CartContext';
import { toast } from 'sonner';

export default function Cart() {
  const {
    items,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalItems,
    totalPrice,
    isCartOpen,
    setIsCartOpen,
  } = useCart();

  const handleCheckout = () => {
    if (items.length === 0) {
      toast.error('Your cart is empty');
      return;
    }
    
    const inquiryItems = items.map(
      (item) => `${item.product.name} x ${item.quantity}`
    ).join('\n');
    
    const message = `Hello IMAKX, I'm interested in the following products:\n\n${inquiryItems}\n\nTotal: ₹${totalPrice.toLocaleString('en-IN')}\n\nPlease contact me for further details.`;
    
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    
    toast.success('Inquiry sent! We will contact you soon.');
  };

  return (
    <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
      <SheetContent className="w-full sm:max-w-lg bg-black border-l border-white/10 flex flex-col">
        <SheetHeader className="border-b border-white/10 pb-4">
          <SheetTitle className="flex items-center gap-3 text-white">
            <ShoppingBag className="h-6 w-6 text-cyan-50" />
            <span className="font-teko text-3xl tracking-wide">YOUR CART</span>
            {totalItems > 0 && (
              <span className="ml-auto text-sm text-gray-400">
                {totalItems} {totalItems === 1 ? 'item' : 'items'}
              </span>
            )}
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
            <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center mb-6">
              <ShoppingBag className="h-10 w-10 text-gray-500" />
            </div>
            <h3 className="font-teko text-2xl text-white mb-2">Your cart is empty</h3>
            <p className="text-gray-400 mb-6">
              Browse our collection and add products to your cart
            </p>
            <Button
              onClick={() => setIsCartOpen(false)}
              className="bg-cyan-50 text-black hover:bg-cyan-100"
            >
              Continue Shopping
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto py-4 space-y-4">
              {items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-4 p-4 bg-white/5 rounded-lg border border-white/10"
                >
                  <div className="w-20 h-20 rounded-md overflow-hidden flex-shrink-0">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-teko text-lg text-white truncate">
                          {item.product.name}
                        </h4>
                        <p className="text-xs text-gray-500 uppercase tracking-wider">
                          {item.product.category}
                        </p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-gray-500 hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity - 1)
                          }
                          className="w-7 h-7 rounded bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-8 text-center text-white text-sm">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity + 1)
                          }
                          className="w-7 h-7 rounded bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <p className="font-teko text-xl text-cyan-50">
                        ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-white/10 pt-4 space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Subtotal</span>
                  <span className="text-white">₹{totalPrice.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Shipping</span>
                  <span className="text-gray-400">Calculated based on location</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-white/10">
                  <span className="font-teko text-xl text-white">Total</span>
                  <span className="font-teko text-2xl text-cyan-50">
                    ₹{totalPrice.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <Button
                  onClick={handleCheckout}
                  className="w-full bg-cyan-50 text-black hover:bg-cyan-100 py-6 text-lg font-semibold group"
                >
                  SEND INQUIRY
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={() => setIsCartOpen(false)}
                    className="flex-1 border-white/20 text-white hover:bg-white/10"
                  >
                    Continue Shopping
                  </Button>
                  <Button
                    variant="outline"
                    onClick={clearCart}
                    className="border-red-500/30 text-red-400 hover:bg-red-500/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <p className="text-xs text-gray-500 text-center">
                Delivery available across Tamil Nadu. Shipping costs calculated based on location.
              </p>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
