import React from "react";
import { Check, ShoppingBag, MapPin, CreditCard } from "lucide-react";

const steps = [
  { id: 1, name: "Cart", icon: ShoppingBag },
  { id: 2, name: "Address", icon: MapPin },
  { id: 3, name: "Payment", icon: CreditCard },
];

export function StepIndicator({ currentStep }: { currentStep: number }) {
  return (
    <div className="w-full max-w-sm mx-auto mb-8">
      <div className="flex items-center">
        {steps.map((step, idx) => {
          const isActive = currentStep === step.id;
          const isCompleted = currentStep > step.id;
          const Icon = step.icon;

          return (
            <React.Fragment key={step.id}>
              {/* Step node */}
              <div className="flex flex-col items-center relative z-10">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 text-sm font-semibold border-2
                    ${isCompleted
                      ? "bg-emerald-500 border-emerald-500 text-white shadow-md shadow-emerald-100"
                      : isActive
                      ? "bg-white border-emerald-500 text-emerald-600 shadow-md shadow-emerald-100 ring-4 ring-emerald-100"
                      : "bg-white border-gray-200 text-gray-400"
                    }`}
                >
                  {isCompleted ? <Check size={16} strokeWidth={2.5} /> : <Icon size={16} />}
                </div>
                <span
                  className={`mt-2 text-xs font-medium tracking-tight whitespace-nowrap ${
                    isActive ? "text-gray-900" : isCompleted ? "text-emerald-600" : "text-gray-400"
                  }`}
                >
                  {step.name}
                </span>
              </div>

              {/* Connector line */}
              {idx < steps.length - 1 && (
                <div className="flex-1 mx-1 -mt-4 relative h-0.5 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="absolute inset-y-0 left-0 bg-emerald-400 transition-all duration-500 rounded-full"
                    style={{ width: currentStep > step.id ? "100%" : "0%" }}
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
