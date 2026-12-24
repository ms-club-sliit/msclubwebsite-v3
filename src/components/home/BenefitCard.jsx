import React from "react";

const BenefitCard = ({ Icon, title, description }) => {
  return (
    <div className="h-full border-t border-line pt-6">
      <Icon
        size={20}
        strokeWidth={1.5}
        className="text-fg-3"
        aria-hidden="true"
      />
      <h3 className="mt-4 text-[17px] font-medium text-fg">{title}</h3>
      <p className="mt-1.5 text-[15px] leading-relaxed text-fg-2">
        {description}
      </p>
    </div>
  );
};

export default BenefitCard;
