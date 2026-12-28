'use client';
import Icon from '@/components/ui/AppIcon';

interface PaymentMethod {
  id: string;
  name: string;
  icon: string;
  description?: string;
  isAvailable: boolean;
}

interface PaymentMethodSelectorProps {
  onPaymentSelect: (methodId: string) => void;
  selectedMethodId: string | null;
}

const paymentMethods: PaymentMethod[] = [
  {
    id: 'razorpay',
    name: 'Razorpay',
    icon: 'CreditCardIcon',
    description: 'Pay securely with cards, UPI, Net Banking & more',
    isAvailable: true,
  },
  {
    id: 'cashfree',
    name: 'Cashfree',
    icon: 'CreditCardIcon',
    description: 'Pay securely with cards, UPI, Net Banking & more',
    isAvailable: true,
  },
  {
    id: 'cod',
    name: 'Cash on Delivery',
    icon: 'WalletIcon',
    description: 'Pay when you receive your order',
    isAvailable: true,
  },
];

const PaymentMethodSelector: React.FC<PaymentMethodSelectorProps> = ({
  onPaymentSelect,
  selectedMethodId,
}) => {
  const handleSelect = (methodId: string) => {
    onPaymentSelect(methodId);
  };

  return (
    <div>
      <h3 className="mb-4 font-heading text-lg font-semibold text-foreground">
        Select Payment Method
      </h3>

      <div className="space-y-3">
        {paymentMethods.map(method => (
          <button
            key={method.id}
            onClick={() => handleSelect(method.id)}
            disabled={!method.isAvailable}
            className={`flex w-full items-center gap-4 rounded-lg border-2 p-4 transition-all duration-200 ${selectedMethodId === method.id
                ? 'border-primary/60 bg-primary/10 shadow-sm'
                : 'border-border bg-background hover:border-primary/40 hover:bg-primary/5'
              } ${!method.isAvailable && 'cursor-not-allowed opacity-50'}`}
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
              <Icon name={method.icon} size={24} className="text-primary" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-medium text-foreground">{method.name}</p>
              {method.description && (
                <p className="text-sm text-muted-foreground">{method.description}</p>
              )}
            </div>
            {selectedMethodId === method.id && (
              <Icon name="CheckCircleIcon" size={24} className="text-primary" />
            )}
            {!method.isAvailable && (
              <span className="text-xs text-muted-foreground">Coming Soon</span>
            )}
          </button>
        ))}
      </div>

      {/* Razorpay Info */}
      {selectedMethodId === 'razorpay' && (
        <div className="mt-4 rounded-lg bg-primary/5 p-3 text-sm text-foreground">
          <div className="flex items-start gap-2">
            <Icon name="ShieldCheckIcon" size={20} className="mt-0.5 text-primary" />
            <div>
              <p className="font-medium">Secure Payment via Razorpay</p>
              <p className="text-muted-foreground">
                Your payment is encrypted and secure. Supports Cards, UPI, Net Banking & Wallets.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Cashfree Info */}
      {selectedMethodId === 'cashfree' && (
        <div className="mt-4 rounded-lg bg-primary/5 p-3 text-sm text-foreground">
          <div className="flex items-start gap-2">
            <Icon name="ShieldCheckIcon" size={20} className="mt-0.5 text-primary" />
            <div>
              <p className="font-medium">Secure Payment via Cashfree</p>
              <p className="text-muted-foreground">
                Your payment is encrypted and secure. Supports Cards, UPI, Net Banking & Wallets.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* COD Info */}
      {selectedMethodId === 'cod' && (
        <div className="mt-4 rounded-lg bg-primary/5 p-3 text-sm text-foreground">
          <div className="flex items-start gap-2">
            <Icon name="WalletIcon" size={20} className="mt-0.5 text-primary" />
            <div>
              <p className="font-medium">Pay on Delivery</p>
              <p className="text-muted-foreground">
                Pay the full amount when your order arrives at your doorstep.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentMethodSelector;