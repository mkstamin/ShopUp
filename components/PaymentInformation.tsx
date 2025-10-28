import { FormDataType } from "@/app/checkout/page";

interface PaymentInformationProps {
  formData: FormDataType;
  handleInputChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const PaymentInformation = ({
  formData,
  handleInputChange,
}: PaymentInformationProps) => {
  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <h2 className="mb-4 text-lg font-semibold text-foreground">
        Payment Information
      </h2>
      <div className="space-y-4">
        <input
          type="text"
          name="cardNumber"
          placeholder="Card Number (16 digits)"
          value={formData.cardNumber}
          onChange={handleInputChange}
          maxLength={16}
          className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <input
            type="text"
            name="expiryDate"
            placeholder="MM/YY"
            value={formData.expiryDate}
            onChange={handleInputChange}
            maxLength={5}
            className="rounded-lg border border-border bg-background px-4 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <input
            type="text"
            name="cvv"
            placeholder="CVV"
            value={formData.cvv}
            onChange={handleInputChange}
            maxLength={3}
            className="rounded-lg border border-border bg-background px-4 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>
    </div>
  );
};

export default PaymentInformation;
